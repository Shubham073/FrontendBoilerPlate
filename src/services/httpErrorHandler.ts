type ErrorListener = (message: string) => void;

class HttpErrorHandler {
  private listeners = new Set<ErrorListener>();

  subscribe(listener: ErrorListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  emit(message: string): void {
    this.listeners.forEach((listener) => listener(message));
  }
}

export const httpErrorHandler = new HttpErrorHandler();
