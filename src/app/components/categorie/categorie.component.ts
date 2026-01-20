import { Component, OnInit } from '@angular/core';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/categorie';

@Component({
  selector: 'app-categorie',
  templateUrl: './categorie.component.html'
})
export class CategorieComponent implements OnInit {
  categories: Categorie[] = []; // Tableau bech n7ottou fih el mekla elli jet mel back

  constructor(private categorieService: CategorieService) { }

  ngOnInit(): void {
    // N'3aytou lel service awel ma t7al el page
    this.categorieService.getCategories().subscribe((res: any) => {
      // ApiPlatform dima y7ot el data f'west "hydra:member"
      this.categories = res['hydra:member'];
    });
  }
}
