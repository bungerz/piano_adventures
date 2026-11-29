export interface MidiNoteMessage {
  midi: number;
  velocity: number; // 0..1
  timeMs: number;
  type: 'on' | 'off';
  deviceName: string;
}

export interface MidiDeviceInfo {
  id: string;
  name: string;
}

export class MidiInputManager {
  private access: MIDIAccess | null = null;
  private listener: ((msg: MidiNoteMessage) => void) | null = null;
  private onDevicesChange: ((devices: MidiDeviceInfo[]) => void) | null = null;

  static isSupported(): boolean {
    return typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
  }

  async connect(
    onNote: (msg: MidiNoteMessage) => void,
    onDevicesChange?: (devices: MidiDeviceInfo[]) => void
  ): Promise<MidiDeviceInfo[]> {
    this.listener = onNote;
    this.onDevicesChange = onDevicesChange ?? null;

    if (!MidiInputManager.isSupported()) {
      return [];
    }

    this.access = await navigator.requestMIDIAccess({ sysex: false });
    this.bindInputs();
    this.access.onstatechange = () => {
      this.bindInputs();
    };
    return this.getDevices();
  }

  getDevices(): MidiDeviceInfo[] {
    if (!this.access) return [];
    const list: MidiDeviceInfo[] = [];
    this.access.inputs.forEach((input) => {
      if (input.state === 'connected') {
        list.push({
          id: input.id,
          name: input.name || 'MIDI Keyboard',
        });
      }
    });
    return list;
  }

  private bindInputs(): void {
    if (!this.access) return;
    this.access.inputs.forEach((input) => {
      input.onmidimessage = (ev: MIDIMessageEvent) => {
        if (!ev.data || ev.data.length < 3 || !this.listener) return;
        const status = ev.data[0] & 0xf0;
        const midi = ev.data[1];
        const vel = ev.data[2];
        const timeMs = performance.now();

        if (status === 0x90 && vel > 0) {
          this.listener({
            midi,
            velocity: vel / 127,
            timeMs,
            type: 'on',
            deviceName: input.name || 'MIDI Keyboard',
          });
        } else if (status === 0x80 || (status === 0x90 && vel === 0)) {
          this.listener({
            midi,
            velocity: 0,
            timeMs,
            type: 'off',
            deviceName: input.name || 'MIDI Keyboard',
          });
        }
      };
    });
    this.onDevicesChange?.(this.getDevices());
  }

  disconnect(): void {
    if (this.access) {
      this.access.inputs.forEach((input) => {
        input.onmidimessage = null;
      });
      this.access.onstatechange = null;
    }
    this.listener = null;
  }
}
