/** Silent no-op DaFeiYu renderer shim for embedded KuroCat 2D canvas. */

export interface DaFeiYuLayout {
  logicalW: number;
  kbCenterX: number;
  kbCenterY: number;
  kbWidth: number;
  kbHeight: number;
  kbTiltRad: number;
  mouseBtnX: number;
  mouseBtnY: number;
  cursor: { x: number; y: number } | null;
  mouseNX: number;
  mouseLeft: boolean;
  mouseRight: boolean;
  mouseActiveAt: number;
  mouseClickAt: number;
  petEnergy: number;
  privacyMode: boolean;
  privacyTypingAt: number;
  is108: boolean;
  keyboardLayout?: '65' | '98' | '108' | 'macbook';
  peekAmount?: number;
}

export class DaFeiYuRenderer {
  public releaseSprites(): void {}
  public onPrivacyModeChanged(_active: boolean): void {}
  public onPrivacyTyping(): void {}
  public resetLeftHandForMouse(): void {}
  public onMouseAction(_now?: number): void {}
  public getHandBusyState(_now: number): { leftHeld: number; rightHeld: number; rightBusy: boolean } {
    return { leftHeld: 0, rightHeld: 0, rightBusy: false };
  }
  public triggerTailPreview(_pt: { x: number; y: number }, _layout: DaFeiYuLayout): void {}
  public onKeyDown(..._args: unknown[]): void {}
  public onKeyUp(_vk: number): void {}
  public update(..._args: unknown[]): void {}
  public renderBody(..._args: unknown[]): void {}
  public renderForeground(..._args: unknown[]): void {}
  public renderEdgePeekHands(..._args: unknown[]): void {}
}
