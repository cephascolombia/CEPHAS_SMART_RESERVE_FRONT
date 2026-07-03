import { environment } from '../../../environments/environment';

export const AppConstants = {
    API: {
        API_BASE_URL: environment.apiUrl,
        ENDPOINTS: {
            AUTH: {
                LOGIN: '/auth/login'
            }
        }
    }
};
