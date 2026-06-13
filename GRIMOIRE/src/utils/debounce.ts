/**
 * Controller to manage debounce functions
 * - debStart     : To use a debounce
 * - debCancel    : To cancel a previous debounce
 * - isDebPending : To know if a debounce is in action
 */
export class DebounceController {

    private timeoutId: ReturnType<typeof setTimeout> | null = null;

    /**
     * Schedule a debounced call, if called again before 
     * the delay, the previous call is cancelled.
     * @param callback Function to execute at the end of the delay
     * @param delay Delay in ms
     */
    debStart(callback: Function, delay: number) {
        
        if(this.timeoutId !== null) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }

        this.timeoutId = setTimeout(() => {
            callback();
            this.timeoutId = null;
        }, delay);
    }

    /**
     * Cancel any pending debounced call.
     */
    debCancel(): void {

        if (this.timeoutId !== null) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }

    /**
     * Check if there is a pending debounced call.
     */
    isDebPending(): boolean {
        return this.timeoutId !== null;
    }
}