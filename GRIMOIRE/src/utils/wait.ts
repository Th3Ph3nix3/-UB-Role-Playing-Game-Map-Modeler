/**
 * A basic function to wait for a determined period of time
 * @param ms Time to sleep for in ms
 */
export default function wait(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}