/**
 * Controller to manage debounce functions
 * - debStart     : To use a debounce
 * - debCancel    : To cancel a previous debounce
 * - isDebPending : To know if a debounce is in action
 */
export default class DebounceController {

    private timeoutId: ReturnType<typeof setTimeout> | null = null;

    private startTime: number = 0;

    /**
     * Schedule a debounced call, if called again before 
     * the delay, the previous call is cancelled.
     * @param callback Function to execute at the end of the delay
     * @param delay Delay in ms
     */
    debStart(callback: Function, delay: number) {
        
        this.debCancel()

        this.timeoutId = setTimeout(() => {
            callback();
            this.timeoutId = null;
        }, delay);

        this.startTime = performance.now();
    }

    /**
     * Cancel any pending debounced call.
     */
    debCancel(): void {

        if (this.timeoutId !== null) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;

            this.startTime = 0;
        }
    }

    /**
     * Check if there is a pending debounced call.
     */
    isDebPending(): number {
        return this.startTime ? 0 : (performance.now() - this.startTime);
    }
}