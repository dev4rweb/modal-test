export type SelectOption = {
  value: string
  label: string
}

export type SettingsFormData = {
  scale: number
  theme: string
  language: string
  stopOnProxyFail: boolean
  appDataPath: string
  optimizationMode: string
  apiPort: string
}
