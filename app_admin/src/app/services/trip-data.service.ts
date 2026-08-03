import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private tripUrl = '/api/trips';

  constructor(private http: HttpClient) { }

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.tripUrl);
  }

  addTrip(formData: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.tripUrl, formData);
  }

  getTrip(tripCode: string): Observable<Trip> {
    console.log('getTrip');
    return this.http.get<Trip>(this.tripUrl + '/' + tripCode);
  }


  updateTrip(formData: Trip): Observable<Trip> {
    console.log('updateTrip');
    return this.http.put<Trip>(this.tripUrl + '/' + formData.code,formData);
  }

  deleteTrip(tripCode: string): Observable<void> {
    console.log('deleteTrip');
    return this.http.delete<void>(this.tripUrl + '/' + tripCode);
  }
  
}