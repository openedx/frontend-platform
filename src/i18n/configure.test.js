import { configure } from './index';

jest.unmock('universal-cookie');

describe('i18n document attributes', () => {
  afterEach(() => {
    document.cookie = 'language=; max-age=0';
    jest.restoreAllMocks();
  });

  it.each([
    ['es-419', 'es-419', 'ltr'],
    ['ar-EG', 'ar', 'rtl'],
    ['de', 'en', 'ltr'],
    [null, 'pt-br', 'ltr'],
  ])('sets the resolved language and direction when the preference cookie is %s', (cookie, lang, dir) => {
    document.documentElement.lang = 'en-us';
    document.documentElement.dir = 'auto';
    jest.spyOn(navigator, 'language', 'get').mockReturnValue('pt-BR');
    if (cookie) {
      document.cookie = `language=${cookie}`;
    }

    configure({
      config: { ENVIRONMENT: 'production', LANGUAGE_PREFERENCE_COOKIE_NAME: 'language' },
      loggingService: { logError: jest.fn() },
      messages: { 'es-419': {}, ar: {}, 'pt-br': {} },
    });

    expect(document.documentElement.lang).toBe(lang);
    expect(document.documentElement.dir).toBe(dir);
  });
});
