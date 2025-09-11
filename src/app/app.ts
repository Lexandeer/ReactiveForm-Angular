import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, ValidationErrors, AbstractControl } from '@angular/forms'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Form');
  private fb = inject(FormBuilder)

  isInDataBase(control: AbstractControl): ValidationErrors | null {

    const value = control.value
    const dataBase = ['A123', 'B456', 'C789']

    if(!value){
      return null;
    }
    return dataBase.includes(value) ? {codeArticle: {value}} : null;
  }

  isPositive(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    return value < 0 ? { prixArticle: {value}} : null
  }

  formArticle = this.fb.group({
    nomArticle: ['', [Validators.required, Validators.minLength(3)]],
    descriptionArticle: ['', [Validators.required]],
    categorieArticle: ['', [Validators.required]],
    prixArticle: ['', [Validators.required, this.isPositive, Validators.pattern(/^\d+(\.\d+)?$/)]],
    quantiteArticle: ['', [Validators.required, Validators.min(0), Validators.pattern(/^\d+(\.\d+)?$/)]],
    codeArticle: ['', [Validators.required, this.isInDataBase]],
    imageArticle: ['', []],
    dateAjoutArticle: ['', [Validators.required]],
  })

  showErrorMessage(controlName: string ): string{
    const control = this.formArticle.get(controlName);
      if (control?.hasError('required')) {
        return 'Ce champ est obligatoire.'
      } else if (control?.hasError('minlength')){
        return 'Le nom doit comporter au moins 3 caractères.'
      } else if (control?.hasError('min')){
        return 'La valeur minimale est 0.'
      }else if (control?.hasError('codeArticle')){
        return 'Le code de l article doit être unique.'
      }else if (control?.hasError('prixArticle')){
        return 'Le prix ne peut pas être inférieur à 0.'
      } else {
        return ''
      }
  }

  onSubmit(){
    console.log(this.formArticle.value);
  }
}
