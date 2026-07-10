import { NAVDURGA_FORMS_TRANSLATED, OFFERINGS_TRANSLATED, BLESSING_MANTRAS_TRANSLATED, TEMPLE_TRANSLATIONS, UI_LABELS } from "./translations";
import { Language, NavdurgaForm, OfferingType, Temple } from "./types";

export function getNavdurgaForms(lang: Language): NavdurgaForm[] {
  return NAVDURGA_FORMS_TRANSLATED[lang] || NAVDURGA_FORMS_TRANSLATED["hindi"];
}

export function getOfferings(lang: Language): OfferingType[] {
  return OFFERINGS_TRANSLATED[lang] || OFFERINGS_TRANSLATED["hindi"];
}

export function getBlessingMantras(lang: Language) {
  return BLESSING_MANTRAS_TRANSLATED[lang] || BLESSING_MANTRAS_TRANSLATED["hindi"];
}

export function getActiveTemple(lang: Language): Temple {
  return TEMPLE_TRANSLATIONS[lang] || TEMPLE_TRANSLATIONS["hindi"];
}

export function getUiLabels(lang: Language): Record<string, string> {
  return UI_LABELS[lang] || UI_LABELS["hindi"];
}
