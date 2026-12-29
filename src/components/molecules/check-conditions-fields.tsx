import { FieldValues } from 'react-hook-form';
import { UI } from '..';
import { useTranslation } from 'react-i18next';
import { getLegalLinks } from '@/constants/legal-links';

export interface CheckConditionsFieldProps {
  form: FieldValues;
}

function CheckConditionsField({ form }: CheckConditionsFieldProps) {
  const { t, i18n } = useTranslation();
  const legalLinks = getLegalLinks(i18n.language);
  return (
    <div className="mt-8">
      <UI.FormField
        control={form.control}
        name="conditions"
        render={({ field }) => (
          <UI.FormItem className="flex flex-row items-start space-x-3 space-y-0">
            <UI.FormControl>
              <UI.Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </UI.FormControl>
            <div className="space-y-1 leading-none">
              <UI.FormLabel className="md:text-md">
                {t('labelAndPlaceholder.legalCheck')}{' '}
                <a
                  href={legalLinks.termsAndConditions}
                  target="_blank"
                  rel="noopener"
                  className="underline"
                >
                  {t('labelAndPlaceholder.termsAndConditions')}{' '}
                </a>{' '}
                {t('labelAndPlaceholder.and')}{' '}
                <a
                  href={legalLinks.dataProtection}
                  target="_blank"
                  rel="noopener"
                  className="underline"
                >
                  {t('labelAndPlaceholder.dataProtection')}
                </a>
                .
              </UI.FormLabel>
            </div>
          </UI.FormItem>
        )}
      />
    </div>
  );
}

export default CheckConditionsField;
