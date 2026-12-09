import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Elemento, ElementoService } from '../elemento.service';

@Component({
  selector: 'app-element-details',
  templateUrl: './element-details.component.html',
  styleUrl: './element-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementDetailsComponent {
  elementoService = inject(ElementoService);
}
