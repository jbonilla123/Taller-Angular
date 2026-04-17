import { Component, OnInit } from '@angular/core';
import { Series } from '../series.model';
import { SeriesService } from '../series.service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.component.html'
})
export class SeriesListComponent implements OnInit {

  series: Array<Series> = [];
  promedio: number = 0;
  selectedSerie!: Series;

  constructor(private seriesService: SeriesService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.getSeries();
  }

  getSeries(): void {
    this.seriesService.getSeries().subscribe({
      next: (data) => {
        console.log("Data received", data);

        this.series = data;
        this.promedio = this.calcularPromedio();

        this.cdr.detectChanges();
      }
    });
  }

  selectSeries(serie: Series): void {
    this.selectedSerie = serie;
  }

  calcularPromedio(): number {
  if (this.series.length === 0) return 0;
  let total = 0;
  this.series.forEach(s => total += s.seasons);
  return total / this.series.length;
}


}