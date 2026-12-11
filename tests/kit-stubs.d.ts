declare module '@kit.ArkData' {
  export const preferences: {
    getPreferencesSync(context: unknown, options: { name: string }): {
      getSync(key: string, defaultValue: string): string;
      putSync(key: string, value: string): void;
      flush(): Promise<void>;
    };
  };
}

declare module '@kit.AbilityKit' {
  export namespace common {
    type Context = unknown;
  }
}
