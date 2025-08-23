import { Component, OnInit } from '@angular/core';
import { TestApi2Service } from '../service/test-api2.service';

@Component({
  selector: 'app-pokemon',
  standalone: false,
  templateUrl: './pokemon.component.html',
  
  styleUrl: './pokemon.component.css'
})
export class PokemonComponent implements OnInit {
  pokemon: any={};
  nombrePokemon: string ="";
  imagenCargada = false;

  constructor(private api: TestApi2Service) {}

  ngOnInit(): void {
    this.searchpokemon();
  }  searchpokemon():void{
    

    this.api.consultapokemon('pikachu').subscribe({
      next:(infoPoke: any)=>{
        this.pokemon = infoPoke;
        console.log(this.pokemon);
      },
      error: (err) => console.error('Error al obtener pokemon:',err)

      
    });
    
  }


  getColor(tipo: string): string {
    const colores: { [key in 'fire' | 'water' | 'grass' | 'electric' | 'psychic' | 'ice' | 'dragon']: string } = {
      fire: "#F08030",
      water: "#6890F0",
      grass: "#78C850",
      electric: "#F8D030",
      psychic: "#F85888",
      ice: "#98D8D8",
      dragon: "#7038F8"
    };
    return colores[tipo as keyof typeof colores] || "#A8A878";  // Valor por defecto aquí
  }
  
  
}


