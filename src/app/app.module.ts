import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductsComponent } from './products/products.component';
import { AddToCartComponent } from './add-to-cart/add-to-cart.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { createAction, StoreModule } from '@ngrx/store';
import * as fromState from './reducers';
import { counterReducer } from './reducers/counter.reducer';
import { CounterComponent } from './store/counter/counter.component';
import { NumbersPipe } from './store/numbers.pipe';
import { Pipe } from '@angular/core';
import { pipe } from 'rxjs';
import { FilterPipe } from './filter.pipe';
import { LoginComponent } from './login/login.component';
@NgModule({
  declarations: [
    AppComponent,
    ProductsComponent,
    AddToCartComponent,
    CounterComponent,
    NumbersPipe,
    FilterPipe,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    
    StoreModule.forRoot({}, {}),
    StoreModule.forRoot({ count: counterReducer }) ,
    StoreModule.forFeature(fromState.stateFeatureKey, fromState.reducers, { metaReducers: fromState.metaReducers })
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})


export class AppModule { }
