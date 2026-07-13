import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StoreService } from './servicies/store-service';
import { Subject, take, takeUntil } from 'rxjs';
import { Category, Product } from '../models';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy{
private storeService=inject(StoreService)
private destroy$=new Subject<void>()
categories:Category[]=[]
products:Product []=[]

ngOnInit(): void {
  this.storeService.getCategories()
  .pipe(
    takeUntil(this.destroy$)
  )
  .subscribe(res=>this.categories=res.data);

this.storeService.getAllProducts()
.pipe(
  takeUntil(this.destroy$)
)
.subscribe(res=>this.products=res.data.items)
 console.log(this.products) 
  
}
 ngOnDestroy(): void {
   this.destroy$.next()
   this.destroy$.complete()
 }

}
