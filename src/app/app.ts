import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
})
export class App {
  colorActual: string = 'white';

  traducirColor: Record<string, string> = {
    'white': 'blanco',
    'red': 'rojo',
    'blue': 'azul',
    'green': 'verde',
    'yellow': 'amarillo',
    'black': 'negro',
    'purple': 'púrpura',
    'orange': 'naranja'
  }

  cambiarColor(color: string)
{
    this.colorActual = color;
}}
