import {test, expect} from '@playwright/test';
import {Notification, NotificationProvider, notify, Toast, ToastProvider, toast} from '../../src/index';

test.describe('Публичные алиасы', () => {
	test('Toast — тот же компонент, что Notification', () => {
		expect(Toast).toBe(Notification);
		expect(ToastProvider).toBe(NotificationProvider);
		expect(toast).toBe(notify);
		expect(Toast.Viewport).toBe(Notification.Viewport);
	});
});
