export {};

declare module "*.svg" {
    const content: any
    export default content
}

declare module "*.png" {
    const content: any
    export default content
}

declare global {
    interface Window {
      Email: any;
    }
  }