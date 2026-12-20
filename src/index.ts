// ── DPUse Framework
import type { NetworkDiagramData, NetworkDiagramOptions, NetworkDiagramVisualiserInterface, NetworkTopologyData } from '@dpuse/dpuse-shared';
import type { NetworkTopologyOptions, NetworkTopologyVisualiserInterface, VisualiserView } from '@dpuse/dpuse-shared';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

// Each view holds a WebGL context until 'destroy' is called, and browsers allow only about 16 per page.
export interface Phoria2View extends VisualiserView {
    canvas: HTMLCanvasElement;
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const PHORIA2_ID = 'phoria2';

// ── Tools ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export class Tool implements NetworkDiagramVisualiserInterface, NetworkTopologyVisualiserInterface {
    // Actions - Render network diagram.
    async renderNetworkDiagram(data: NetworkDiagramData, renderTo: HTMLElement, options?: NetworkDiagramOptions, callback?: () => void): Promise<Phoria2View> {
        const { renderNetworkDiagram } = await import('@/networkDiagram');
        const handle = renderNetworkDiagram(data, renderTo, options);
        callback?.();
        return { canvas: handle.canvas, destroy: handle.destroy, resize: handle.resize, vendorId: PHORIA2_ID };
    }

    // Actions - Render network topology.
    async renderNetworkTopology(data: NetworkTopologyData, renderTo: HTMLElement, options?: NetworkTopologyOptions, callback?: () => void): Promise<Phoria2View> {
        const { renderNetworkTopology } = await import('@/networkTopology');
        const handle = renderNetworkTopology(data, renderTo, options);
        callback?.();
        return { canvas: handle.canvas, destroy: handle.destroy, resize: handle.resize, vendorId: PHORIA2_ID };
    }
}
