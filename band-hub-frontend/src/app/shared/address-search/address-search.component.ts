import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  Renderer2, SimpleChanges
} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {Address} from '../../core/models/location.model';
import {environment} from '../../../environments/environment';

@Component({
  selector: 'app-address-search',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgForOf,
    NgClass
  ],
  templateUrl: './address-search.component.html',
  styleUrl: './address-search.component.css'
})
export class AddressSearchComponent implements OnInit, OnDestroy, OnChanges {
  searchTerm: string = '';
  suggestions: any[] = [];
  selectedAddress: Address = {
    street: '',
    number: '',
    city: '',
    postalCode: '',
    country: '',
    latitude: 0,
    longitude: 0
  };
  placeholderValue = 'Miasto';
  apiKey: string = environment.geoapifyApiKey;

  @Input() customClass = '';
  @Input() placeholderInput = '';
  @Input() defaultAddress?: Address;
  @Output() address: EventEmitter<Address> = new EventEmitter();
  private globalClickListener?: () => void;

  constructor(
    private http: HttpClient,
    private elRef: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    this.globalClickListener = this.renderer.listen('document', 'click', (event: MouseEvent) => {
      if (!this.elRef.nativeElement.contains(event.target)) {
        this.suggestions = [];
      }
    });
    if (this.placeholderInput) {
      this.placeholderValue = this.placeholderInput;
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['defaultAddress'] && this.defaultAddress && !this.searchTerm) {
      const city = this.defaultAddress.city?.trim();
      const country = this.defaultAddress.country?.trim();
      const street = this.defaultAddress?.street.trim();
      const number = this.defaultAddress?.number.trim();
      const postalCode = this.defaultAddress?.postalCode.trim();

      if(street && number) {
        this.searchTerm += [street, number].filter(Boolean).join(' ');
        this.searchTerm += ', '
      }

      if (postalCode) {
        this.searchTerm += postalCode;
        this.searchTerm += ', ';
      }

      if (city || country) {
        this.searchTerm += [city, country].filter(Boolean).join(', ');
      }
    }
  }

  ngOnDestroy() {
    if (this.globalClickListener) {
      this.globalClickListener();
    }
  }

  onSearch() {
    if (this.searchTerm.length < 3) return;

    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(this.searchTerm)}&limit=10&lang=pl&apiKey=${this.apiKey}&layers=address,locality,street&filter=countrycode:pl`;

    this.http.get<any>(url).subscribe(res => {
      this.suggestions = res.features
        .filter((feature: any) => {
          const props = feature.properties;

          const isUnwantedAdministrativeUnit =
            (props.county || props.municipality || props.state) &&
            !props.city && !props.town && !props.village;

          const isUnwantedByRegex =
            /^(powiat|gmina|województwo)\s/i.test(props.formatted);

          return !isUnwantedAdministrativeUnit && !isUnwantedByRegex;
        })
        .map((feature: any) => ({
          formatted: feature.properties.formatted,
          components: feature.properties
        }));
    });
  }

  selectSuggestion(suggestion: any) {
    const comp = suggestion.components;

    this.selectedAddress = {
      street: comp.street || '',
      number: comp.housenumber || '',
      city: comp.city || comp.town || comp.village || '',
      postalCode: comp.postcode || '',
      country: comp.country || '',
      latitude: comp.lat,
      longitude: comp.lon
    };

    const parts = [];

    if (comp.street) {
      const streetLine = comp.housenumber ? `${comp.street} ${comp.housenumber}` : comp.street;
      parts.push(streetLine);
    }

    if (comp.postcode) {
      parts.push(comp.postcode);
    }

    const city = comp.city || comp.town || comp.village;
    if (city) parts.push(city);

    if (comp.country) parts.push(comp.country);


    this.searchTerm = parts.join(', ');
    this.suggestions = [];
    this.address.emit(this.selectedAddress);
  }

}
