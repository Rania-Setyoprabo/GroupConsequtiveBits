export function countRuns(bits: string): { bit: string; count: number}[] {
    const runs: { bit: string; count: number }[] = []

    for (let i = 0; i < bits.length; i++) {
        const value = bits[i]
        const previous = runs[runs.length - 1]
        if (previous !== undefined && previous.bit === value) {
            previous.count++;
        } else {
            runs[runs.length]={bit: value, count: 1}
        }
    }
    return runs
}