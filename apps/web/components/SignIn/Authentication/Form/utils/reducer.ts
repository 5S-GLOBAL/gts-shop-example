export enum IAuthenticationSteps {
  SIGNED_OUT_STATUS = 'SIGNED_OUT',
  CODE_VERIFY_STATUS = 'CODE_VERIFY',
  SIGNED_IN_STATUS = 'SIGNED_IN',
  WORKED_IN_STATUS = 'WORKED_IN_STATUS',
}

export declare type RequestCode = {
  address: string;
  channel: 'phone' | 'email';
};

export interface IAuthenticationSignedOut {
  step: IAuthenticationSteps.SIGNED_OUT_STATUS;
}

export interface IAuthenticationCodeVerify extends Omit<IAuthenticationSignedOut, 'step'> {
  step: IAuthenticationSteps.CODE_VERIFY_STATUS;
  request_code: RequestCode;
  request_code_expires: string;
  profile_id: string;
}

export interface IAuthenticationSignedIn extends Omit<IAuthenticationCodeVerify, 'step'> {
  step: IAuthenticationSteps.SIGNED_IN_STATUS;
  access_token: string;
  refresh_token: string;
  expire_at: string;
}

export type IAuthentication =
  | IAuthenticationSignedOut
  | IAuthenticationCodeVerify
  | IAuthenticationSignedIn;

export interface IRequestCodeAction {
  type: IAuthenticationActionTypes.REQUEST_CODE_ACTION;
  payload: {
    request_code: RequestCode;
    request_code_expires: string;
    profile_id: string;
  };
}

export interface ISignInByCodeAction {
  type: IAuthenticationActionTypes.SIGN_IN_BY_CODE;
  payload: {
    profile_id: string;
    access_token: string;
    refresh_token: string;
    expire_at: string;
  };
}

export interface ISignOutAction {
  type: IAuthenticationActionTypes.SIGN_OUT;
  payload?: undefined;
}

export enum IAuthenticationActionTypes {
  REQUEST_CODE_ACTION = 'auth/request_code',
  SIGN_IN_BY_CODE = 'auth/sign_by_code',
  SIGN_OUT = 'auth/sign_out',
}

export type IAuthenticationAction = IRequestCodeAction | ISignInByCodeAction | ISignOutAction;

export const initialState: IAuthentication = {
  step: IAuthenticationSteps.SIGNED_OUT_STATUS,
};

export function authenticationReducer(
  state: IAuthentication,
  action: IAuthenticationAction
): IAuthentication {
  const { type, payload } = action;

  switch (type) {
    case IAuthenticationActionTypes.REQUEST_CODE_ACTION:
      return {
        ...state,
        step: IAuthenticationSteps.CODE_VERIFY_STATUS,
        ...payload,
      };

    case IAuthenticationActionTypes.SIGN_IN_BY_CODE:
      if (state.step !== IAuthenticationSteps.CODE_VERIFY_STATUS) {
        return state;
      }

      return {
        ...state,
        step: IAuthenticationSteps.SIGNED_IN_STATUS,
        ...payload,
      };

    case IAuthenticationActionTypes.SIGN_OUT:
      return initialState;

    default:
      return state;
  }
}
