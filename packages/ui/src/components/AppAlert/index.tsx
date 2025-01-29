import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from '../Modal';
import { Button } from '../Button';

type AppAlertType = 'success' | 'error' | 'warning' | 'info';

type AppAlertProps = {
  message: string;
  type?: AppAlertType;
};

type AppAlertRef = {
  show: (props: AppAlertProps) => Promise<true>;
  dismiss: () => void;
};

type PromiseRef = {
  resolve: (value: true) => void;
};

const AppAlertRoot: React.ForwardRefRenderFunction<AppAlertRef> = (_, ref) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState<string>();
  const promiseRef = useRef<PromiseRef>();

  const dismiss = useCallback(() => {
    setIsOpen(false);
    setMessage(undefined);
    promiseRef.current?.resolve(true);
    promiseRef.current = undefined;
  }, []);

  const show = useCallback((props: AppAlertProps) => {
    setIsOpen(true);
    setMessage(props.message);
    return new Promise<true>((resolve) => {
      promiseRef.current = { resolve };
    });
  }, []);

  useImperativeHandle(ref, () => ({ show, dismiss }), [dismiss, show]);

  useEffect(() => {
    return () => {
      dismiss();
    };
  }, [dismiss]);

  return (
    <Modal isOpen={isOpen} onClose={dismiss} className="">
      <div className="flex w-full flex-col space-y-4">
        <div>{message}</div>
        <div className="w-full flex justify-center items-center">
          <Button className="w-full max-w-[150px]" onClick={dismiss}>
            {t('ok')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

const AppAlertRootWithRef = forwardRef(AppAlertRoot);

export const AppAlert = () => {
  const alertRef = React.useRef<AppAlertRef>();

  const setRef = React.useCallback((ref: AppAlertRef | null) => {
    if (ref) {
      alertRef.current = ref;
      addNewRef(ref);
    } else {
      removeOldRef(alertRef.current);
    }
  }, []);

  return <AppAlertRootWithRef ref={setRef} />;
};

let refs: { current: AppAlertRef | null }[] = [];

function addNewRef(ref: AppAlertRef) {
  refs.push({
    current: ref,
  });
}

function removeOldRef(ref: AppAlertRef | null) {
  refs = refs.filter((r) => r.current !== ref && !!r.current);
  ref?.dismiss();
}

function getRef() {
  const reversePriority = [...refs].reverse();
  const activeRef = reversePriority.find((ref) => ref?.current !== null);
  return activeRef ? activeRef.current : null;
}

AppAlert.show = async (props: AppAlertProps) => {
  return getRef()?.show(props);
};

AppAlert.dismiss = () => {
  getRef()?.dismiss();
};
