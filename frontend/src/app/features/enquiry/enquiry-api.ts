import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface EnquiryRequest {
  name: string;
  phone: string;
  experience: string;
  preferredDate: string;
  groupSize: number;
  vehicle: string;
  notes: string;
}

@Injectable({ providedIn: 'root' })
export class EnquiryApi {
  private readonly http = inject(HttpClient);

  create(request: EnquiryRequest) {
    return this.http.post<{ reference: string }>(environment.apiUrl + '/enquiries', request);
  }
}
