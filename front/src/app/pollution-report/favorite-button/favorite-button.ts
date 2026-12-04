import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngxs/store';
import { Pollution } from '../../models/pollution';
import { ToastService } from '../../core/services/toast';
import { ToggleFavorite } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';

@Component({
  selector: 'app-favorite-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './favorite-button.html',
  styleUrl: './favorite-button.scss',
})
export class FavoriteButton {
  private readonly store = inject(Store);
  private readonly toast = inject(ToastService);

  readonly pollution = input.required<Pollution>();
  readonly withLabel = input(false);

  private readonly items = this.store.selectSignal(FavoritesState.items);

  readonly isFavorite = computed(() =>
    this.items().some((p) => String(p.id) === String(this.pollution().id)),
  );

  toggle(event: Event): void {
    // Le bouton est placé dans des cartes cliquables : on évite la navigation
    event.preventDefault();
    event.stopPropagation();

    const wasFavorite = this.isFavorite();
    this.store.dispatch(new ToggleFavorite(this.pollution()));
    this.toast.show(
      wasFavorite ? 'Retiré de vos favoris.' : 'Ajouté à vos favoris.',
      wasFavorite ? 'info' : 'success',
    );
  }
}
