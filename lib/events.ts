/** Hızlı geçiş menüsünü başka bir bileşenden (ör. telefon menüsü, 404) açmak için olay adı. */
export const OPEN_COMMAND_MENU = "komut-menusu-ac";

export const openCommandMenu = () => window.dispatchEvent(new Event(OPEN_COMMAND_MENU));
