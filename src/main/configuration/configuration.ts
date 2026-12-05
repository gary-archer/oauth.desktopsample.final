import type {AppConfiguration} from './appConfiguration';
import type {OAuthConfiguration} from './oauthConfiguration';

/*
 * A holder for configuration settings
 */
export interface Configuration {
    app: AppConfiguration;
    oauth: OAuthConfiguration;
}
