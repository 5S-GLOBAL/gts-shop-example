import * as React from 'react';

import { useAuth } from '#providers/AuthProvider/index.ts';
import { IRequestCodeQuery } from '#app/api/auth/request_code/route';
import { ISignInByCodeQuery } from '#app/api/auth/sign_in_by_code/route';

import {
  authenticationReducer,
  IAuthenticationActionTypes,
  IAuthenticationSteps,
  initialState,
} from './utils';

import RequestCode from './RequestCode';
import VerifyCode from './VerifyCode';
import { userService } from '#services/userService';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onSuccess: () => void;
}>;

const Form: React.FC<Props> = ({ onSuccess }) => {
  const { signIn } = useAuth();
  const [state, dispatch] = React.useReducer(authenticationReducer, initialState);

  const handleRequestCode = async (values: IRequestCodeQuery) => {
    const response = await userService().requestCode(values);

    const {
      meta: { expires },
      data,
    } = response;

    dispatch({
      type: IAuthenticationActionTypes.REQUEST_CODE_ACTION,
      payload: {
        request_code: {
          channel: data.channel,
          address: data.address,
        },
        request_code_expires: expires,
        profile_id: data.profile_id,
      },
    });
  };

  const handleVerifyCode = async (values: ISignInByCodeQuery) => {
    const response = await signIn!(values);

    dispatch({
      type: IAuthenticationActionTypes.SIGN_IN_BY_CODE,
      payload: response.data,
    });

    onSuccess();
  };

  const handleReset = () => {
    console.log('handleReset');

    dispatch({
      type: IAuthenticationActionTypes.SIGN_OUT,
    });
  };

  return (
    <>
      {state.step === IAuthenticationSteps.SIGNED_OUT_STATUS && (
        <RequestCode
          state={state}
          onRequestCode={handleRequestCode}
        />
      )}

      {state.step === IAuthenticationSteps.CODE_VERIFY_STATUS && (
        <VerifyCode
          state={state}
          onVefiryCode={handleVerifyCode}
          onRequestCode={handleRequestCode}
          onReset={handleReset}
        />
      )}
    </>
  );
};

export default Form;
