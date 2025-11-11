import * as React from 'react';
import cx from 'clsx';

import 'dayjs/locale/ru';
import { DateInput, DatesProvider } from '@mantine/dates';

import { createSuggestions } from '@dadata/suggestions';
import '@dadata/suggestions/styles';

import classes from './Passport.module.css';
import { Checkbox, Group, SimpleGrid, Stack, Text, TextInput } from '@mantine/core';

import Section from '../../Section';

import { useMask } from '@react-input/mask';
import { useFormContext } from 'react-hook-form';
import { ICheckoutValues } from '#forms/Checkout';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Passport: React.FC<Props> = ({ className }) => {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<ICheckoutValues>();

  const token = process.env.NEXT_PUBLIC_DADATA_TOKEN!;
  const type = 'fms_unit';

  const issuedByInput = React.useRef<HTMLInputElement>(null);
  const issuedByField = register('passport.issued_by');

  const seriesInput = useMask({
    mask: '____',
    replacement: { _: /\d/ },
    showMask: true,
  });
  const seriesField = register('passport.series');

  const numberInput = useMask({
    mask: '______',
    replacement: { _: /\d/ },
    showMask: true,
  });
  const numberField = register('passport.number');

  React.useEffect(() => {
    if (!issuedByInput.current) {
      return;
    }

    createSuggestions(issuedByInput.current, {
      token,
      type,
      hint: false,
      formatResult: (_value, _currentValue, suggestion) =>
        `${suggestion.data.code} — ${suggestion.data.name}`,
    });
  }, [token]);

  return (
    <DatesProvider settings={{ locale: 'ru' }}>
      <Section className={cx(classes.root, className)}>
        <Text
          ta="right"
          fw={500}
          lh={1.2}
        >
          Паспорт гражданина РФ
        </Text>

        <Stack>
          <SimpleGrid cols={{ base: 1, sm: 1, md: 2 }}>
            <Group wrap="nowrap">
              <TextInput
                {...seriesField}
                ref={(e) => {
                  seriesField.ref(e);
                  seriesInput.current = e as HTMLInputElement;
                }}
                label="Серия"
                placeholder="1111"
                error={!!errors.passport?.series}
              />

              <TextInput
                {...numberField}
                ref={(e) => {
                  numberField.ref(e);
                  numberInput.current = e as HTMLInputElement;
                }}
                label="Номер"
                placeholder="222333"
                error={!!errors.passport?.number}
              />
            </Group>

            <Group />

            <DateInput
              value={watch('passport.issued_at')}
              onChange={(value) => setValue('passport.issued_at', value!)}
              valueFormat="DD.MM.YYYY"
              label="Дата выдачи"
              placeholder="05.05.2005"
              error={!!errors.passport?.issued_at}
            />
          </SimpleGrid>

          <TextInput
            {...issuedByField}
            ref={(e) => {
              issuedByField.ref(e);
              issuedByInput.current = e as HTMLInputElement;
            }}
            label="Кем выдан"
            placeholder="Код или название подразделения"
            error={!!errors.passport?.issued_at}
          />

          <Text
            c="dimmed"
            size="sm"
          >
            Все товары доставляются из-за рубежа, и согласно требованиям таможенного
            законодательства Российской Федерации оформление посылки от вашего имени возможно только
            при наличии паспортной информации.
          </Text>

          <Checkbox
            {...register('personal_data_consent')}
            mt="md"
            label={
              <>
                Я даю согласие на обработку своих персональных данных в соответствии с{' '}
                <Link
                  href="/docs/personal-data-processing-policy"
                  target="_blank"
                >
                  Политикой обработки персональных данных
                </Link>
              </>
            }
          />

          <Checkbox
            {...register('marketing_consent')}
            label="Я даю согласие на получение рекламных рассылок в виде e-mail, sms или в мессенджерах"
          />
        </Stack>
      </Section>
    </DatesProvider>
  );
};

export default Passport;
