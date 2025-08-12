import { Component, inject, signal } from '@angular/core';
import { CharacterList } from '../../components/shared/dragonball/character-list/character-list';
import { Character } from '../../interfaces/character.interface';
import { CharacterAdd } from '../../components/shared/dragonball/character-add/character-add';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  templateUrl: './dragonball-super-page.html',
  selector: 'dragonball-super',
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuperPage {
  public dragonballService = inject(DragonballService);
  // characters = signal<Character[]>([
  //   {
  //     id: 1,
  //     name: 'Goku',
  //     power: 9001,
  //   },
  //   {
  //     id: 2,
  //     name: 'Vegetta',
  //     power: 8000,
  //   },
  // ]);

  // addCharacter(character: Character) {
  //   this.characters.update((list) => [...list, character]);
  // }
}
