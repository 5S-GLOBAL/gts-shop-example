import * as React from 'react';
import cx from 'clsx';

import classes from './Delivery.module.css';
import { Badge, Divider, Group, Radio, Stack, Text } from '@mantine/core';

import Section from '../../Section';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Delivery: React.FC<Props> = ({ className }) => {
  return (
    <Section className={cx(classes.root, className)}>
      <Text
        ta="right"
        fw={500}
        lh={1.2}
      >
        Способ доставки
      </Text>

      <Radio.Group
        size="md"
        value="ems"
      >
        <Stack gap="xs">
          <Radio
            classNames={{ inner: classes.radio }}
            value="ems"
            label={
              <Text
                size="md"
                fw={500}
              >
                Курьер
              </Text>
            }
            description="Вам не нужно никуда ехать — наш курьер привезет все по указанному адресу."
          />

          <Divider />

          <Radio
            classNames={{ inner: classes.radio }}
            value="standard"
            disabled
            label={
              <Group>
                <Text
                  size="md"
                  fw={500}
                >
                  Самовывоз
                </Text>

                <Badge>Скоро</Badge>
              </Group>
            }
            description="Самостоятельно забрать свой заказ из ближайшего пункта выдачи в удобное для вас время."
          />
        </Stack>
      </Radio.Group>
    </Section>
  );
};

export default Delivery;
