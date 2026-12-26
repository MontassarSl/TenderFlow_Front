import { HttpErrorResponse } from '@angular/common/http';

/**
 * Extrait un message lisible d'une erreur HTTP.
 * Le backend renvoie toujours un ApiResponse { status, message, payload } même en cas d'erreur.
 */
export function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'Cannot reach the server (backend stopped on port 8081, or request blocked by CORS).';
    }
    const serverMessage = err.error?.message;
    if (typeof serverMessage === 'string' && serverMessage.length > 0) {
      return serverMessage;
    }
  }
  return fallback;
}
