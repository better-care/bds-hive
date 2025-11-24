import {Component, CUSTOM_ELEMENTS_SCHEMA, OnInit} from '@angular/core';
import {BdsReactiveFormsModule, BdsRadioGroupValueAccessorDirective} from '@better/bds-angular';
import {FormGroup, FormControl, ReactiveFormsModule, Validators, AbstractControl, ValidatorFn} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    BdsReactiveFormsModule,
    BdsRadioGroupValueAccessorDirective,
    ReactiveFormsModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent implements OnInit {
  title: string = 'Patient Preferences & Consent';
  isSubmitted: boolean = false;

  BdsHiveForm: FormGroup = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    language: new FormControl('English', [Validators.required]),
    activity: new FormControl('Sedentary', [Validators.required]),
    diet: new FormControl([]),
    wellnessTips: new FormControl(''),
    communication: new FormControl('', [Validators.required]),
    email: new FormControl('', [this.emailValidator()]),
    phone: new FormControl('', [this.phoneValidator()])
  });

  emailValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const communication: string = control.parent?.get('communication')?.value;

      if (communication === 'email' && !control.value?.trim()) {
        return { required: true };
      }
      return control.value ? Validators.email(control) : null;
    };
  }

  phoneValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const communication: string = control.parent?.get('communication')?.value;
      if (communication === 'gsm' && !control.value?.trim()) {
        return { required: true };
      }
      return control.value ? Validators.pattern('^\\+?[0-9]{10,15}$')(control) : null;
    };
  }

  ngOnInit(): void {
    this.BdsHiveForm.get('communication')?.valueChanges.subscribe(() => {
      this.BdsHiveForm.get('email')?.updateValueAndValidity();
      this.BdsHiveForm.get('phone')?.updateValueAndValidity();
    });
  }

  firstNameError(): string | null {
    const control: AbstractControl | null = this.BdsHiveForm.get('firstName');
    if (control?.touched && control?.errors) {
      if (control.errors['required']) return 'First name is required.';
      if (control.errors['minlength']) return 'First name must be at least 2 characters.';
    }
    return null;
  }

  lastNameError(): string | null {
    const control: AbstractControl | null  = this.BdsHiveForm.get('lastName');
    if (control?.touched && control?.errors) {
      if (control.errors['required']) return 'Last name is required.';
      if (control.errors['minlength']) return 'Last name must be at least 2 characters.';
    }
    return null;
  }

  communicationError(): string | null {
    const control: AbstractControl | null = this.BdsHiveForm.get('communication');
    if (control?.touched && control?.errors?.['required']) {
      return 'Please select your communication preference.';
    }
    return null;
  }

  emailError(): string | null {
    const control: AbstractControl | null  = this.BdsHiveForm.get('email');
    if (control?.touched && control?.errors) {
      if (control.errors['required']) return 'Email address is required.';
      if (control.errors['email']) return 'Please enter a valid email address.';
    }
    return null;
  }

  phoneError(): string | null {
    const control: AbstractControl | null = this.BdsHiveForm.get('phone');
    if (control?.touched && control?.errors) {
      if (control.errors['required']) return 'Phone number is required.';
      if (control.errors['pattern']) return 'Please enter a valid phone number.';
    }
    return null;
  }

  get showEmailField(): boolean {
    return this.BdsHiveForm.get('communication')?.value === 'email';
  }

  get showGsmField(): boolean {
    return this.BdsHiveForm.get('communication')?.value === 'gsm';
  }

  onSubmit(): void {
    if (this.BdsHiveForm.valid) {
      this.isSubmitted = true;
      console.log('Form Submitted', this.BdsHiveForm.value);
    }
  }

  resetForm(): void {
    this.BdsHiveForm.reset({
      firstName: '',
      lastName: '',
      language: 'English',
      activity: 'Sedentary',
      diet: [],
      wellnessTips: '',
      communication: '',
      email: ''
    });

    this.isSubmitted = false;
    console.log('Form cleared');
  }
}
