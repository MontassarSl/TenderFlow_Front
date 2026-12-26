import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Valide que la date de fin n'est pas avant la date de début (format ISO yyyy-MM-dd). */
export function dateRangeValidator(startKey: string, endKey: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const start = group.get(startKey)?.value;
    const end = group.get(endKey)?.value;
    return start && end && end < start ? { dateRange: true } : null;
  };
}
