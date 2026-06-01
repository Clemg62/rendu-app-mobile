import { LocalNotifications } from '@capacitor/local-notifications';

export const useNotifications = () => {
  const requestPermission = async () => {
    try {
      const { display } = await LocalNotifications.requestPermissions(); 
      return display === 'granted';
    } catch (e) {
      console.warn("Les notifications ne marchent que sur mobile/émulateur.");
      return false;
    }
  };

    const sendNotification = async (title: string, body: string) => {
        const hasPermission = await requestPermission();
    
    if (hasPermission) {
      await LocalNotifications.schedule({ 
        notifications: [ 
          {
            title: title, 
            body: body, 
            id: Math.floor(Math.random() * 100000), 
            schedule: { at: new Date(Date.now() + 1000) } 
          }
        ]
      });
    }
  };

  return { requestPermission, sendNotification };
};