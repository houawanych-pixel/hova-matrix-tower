import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { weld, reorder, quantize, prune, mergeDocuments, unpartition } from '@gltf-transform/functions'; import { MeshoptEncoder } from 'meshoptimizer';
await MeshoptEncoder.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const d = await io.read('../out/office_raw.glb'), t = await io.read('../out/tablet_raw.glb');
const old = d.getRoot().listNodes().find(n => n.getName() === 'W_tablet'); old?.dispose();
mergeDocuments(d, t); const [s0, s1] = d.getRoot().listScenes(); for (const n of s1.listChildren()) s0.addChild(n); s1.dispose();
await d.transform(unpartition(), weld(), prune({ keepAttributes: true }), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 16, quantizeNormal: 10, quantizeTexcoord: 16 }));
d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
console.log(d.getRoot().listNodes().map(n => n.getName()).join(' ')); await io.write('../out/office-final.glb', d);
