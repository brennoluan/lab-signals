import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Elemento, ElementoService } from '../elemento.service';

@Component({
  selector: 'app-element-list',
  templateUrl: './element-list.component.html',
  styleUrl: './element-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementListComponent {
  elementoService = inject(ElementoService);

  selecionarElemento(elemento: Elemento) {
    this.elementoService.selecionarElemento(elemento);
  }

  alternarFavorito(elemento: Elemento) {
    if (this.elementoService.obterFavoritos().includes(elemento)) {
      this.elementoService.removerFavoritos(elemento);
    } else {
      this.elementoService.adicionarFavorito(elemento);
    }
  }
}
