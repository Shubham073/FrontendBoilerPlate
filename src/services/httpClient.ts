import axios, { AxiosError } from 'axios';
import { API_TIMEOUT_MS } from '../utils/constants';
import { httpErrorHandler } from './httpErrorHandler';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

type AuthTokenReader = () => string | null;
type UnauthorizedHandler = () => void;

let readAuthToken: AuthTokenReader = () => null;
let onUnauthorized: UnauthorizedHandler = () => {};

export const configureHttpClientAuth = (
  tokenReader: AuthTokenReader,
  unauthorizedHandler?: UnauthorizedHandler,
): void => {
  readAuthToken = tokenReader;
  onUnauthorized = unauthorizedHandler ?? (() => {});
};

export const httpClient = axios.create({
  baseURL,
  timeout: API_TIMEOUT_MS,
});

httpClient.interceptors.request.use((config) => {
  const token = readAuthToken();

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      onUnauthorized();
    }

    const fallbackMessage = 'Something went wrong while contacting the server.';
    const message = error.response?.data?.message ?? error.message ?? fallbackMessage;

    httpErrorHandler.emit(message);

    return Promise.reject(new Error(message));
  },
);
