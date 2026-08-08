import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

import { Hero } from '../hero';
import { HeroService } from '../hero.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-hero-detail',
  templateUrl: './hero-detail.component.html',
  styleUrls: [ './hero-detail.component.css' ]
})
export class HeroDetailComponent implements OnInit {
  hero: Hero | undefined;
  heroForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private heroService: HeroService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getHero();

    

  }

  getHero(): void {
    const id = parseInt(this.route.snapshot.paramMap.get('id')!, 10);
    this.heroService.getHero(id)
      .subscribe(hero =>
        {
          this.hero = hero;

          if (this.hero?.id === 15) {
          this.heroForm = this.formBuilder.group({
            power: ['', [Validators.required, Validators.min(0)]],
            energy: ['', [Validators.required, Validators.min(0)]],
            weapon: ['', Validators.required],
            armor: ['', [Validators.required, Validators.min(0)]],
            speed: ['', [Validators.required, Validators.min(0)]],
          });
        }
        }); 

  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.hero?.id === 15) {

      console.log('entered 15th hero')
      if (this.heroForm.invalid) {
      this.heroForm.markAllAsTouched();
      console.log('Form is invalid');
      return;
    }
    }

    console.log('entering SAVE function')
    if (this.hero) {
      this.heroService.updateHero(this.hero)
        .subscribe(() => this.goBack());
    }

  }
}
