import type { CanvasElement } from '@/store/useCanvasStore'

export async function compileArchitecture(
    elements: CanvasElement[],
): Promise<string> {
    const domTree = elements.map(({ id, type, x, y, props }) => ({
        i: id,
        t: type,
        x: Math.round(x),
        y: Math.round(y),
        p: props,
    }))

    const payload = JSON.stringify({
        v: 1,
        t: 'canvas',
        c: domTree,
    })

    console.log(payload)

    return Promise.resolve(payload)
}