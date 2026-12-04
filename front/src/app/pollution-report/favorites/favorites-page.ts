import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { Pollution } from '../../models/pollution';
import { ToastService } from '../../core/services/toast';
import { ClearFavorites, RemoveFavorite } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { FavoriteButton } from '../favorite-button/favorite-button';

@Component({
  selector: 'app-favorites-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, DatePipe, FavoriteButton],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.scss',
})
export class FavoritesPage {
  private readonly store = inject(Store);
  private readonly toast = inject(ToastService);

  readonly favorites = this.store.selectSignal(FavoritesState.items);
  readonly count = this.store.selectSignal(FavoritesState.countFavorites);

  clearAll(): void {
    if (!confirm('Vider tous vos favoris ? Cette action est irréversible.')) return;
    this.store.dispatch(new ClearFavorites());
    this.toast.show('Tous vos favoris ont été supprimés.', 'info');
  }

  remove(pollution: Pollution): void {
    this.store.dispatch(new RemoveFavorite(pollution.id));
    this.toast.show('Retiré de vos favoris.', 'info');
  }
}
