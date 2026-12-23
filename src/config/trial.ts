import alarmResponse640Avif from '../assets/media/trial/alarm-response-640.avif'
import alarmResponse640Webp from '../assets/media/trial/alarm-response-640.webp'
import alarmResponse960Avif from '../assets/media/trial/alarm-response-960.avif'
import alarmResponse960Webp from '../assets/media/trial/alarm-response-960.webp'
import alarmResponse1280Avif from '../assets/media/trial/alarm-response-1280.avif'
import alarmResponse1280Webp from '../assets/media/trial/alarm-response-1280.webp'
import alarmResponse1600Avif from '../assets/media/trial/alarm-response-1600.avif'
import alarmResponse1600Webp from '../assets/media/trial/alarm-response-1600.webp'
import drillingPlan640Avif from '../assets/media/trial/drilling-plan-640.avif'
import drillingPlan640Webp from '../assets/media/trial/drilling-plan-640.webp'
import drillingPlan960Avif from '../assets/media/trial/drilling-plan-960.avif'
import drillingPlan960Webp from '../assets/media/trial/drilling-plan-960.webp'
import drillingPlan1280Avif from '../assets/media/trial/drilling-plan-1280.avif'
import drillingPlan1280Webp from '../assets/media/trial/drilling-plan-1280.webp'
import drillingPlan1600Avif from '../assets/media/trial/drilling-plan-1600.avif'
import drillingPlan1600Webp from '../assets/media/trial/drilling-plan-1600.webp'
import extractionVisualization640Avif from '../assets/media/trial/extraction-visualization-640.avif'
import extractionVisualization640Webp from '../assets/media/trial/extraction-visualization-640.webp'
import extractionVisualization960Avif from '../assets/media/trial/extraction-visualization-960.avif'
import extractionVisualization960Webp from '../assets/media/trial/extraction-visualization-960.webp'
import extractionVisualization1280Avif from '../assets/media/trial/extraction-visualization-1280.avif'
import extractionVisualization1280Webp from '../assets/media/trial/extraction-visualization-1280.webp'
import extractionVisualization1600Avif from '../assets/media/trial/extraction-visualization-1600.avif'
import extractionVisualization1600Webp from '../assets/media/trial/extraction-visualization-1600.webp'
import integration640Avif from '../assets/media/trial/system-integration-640.avif'
import integration640Webp from '../assets/media/trial/system-integration-640.webp'
import integration960Avif from '../assets/media/trial/system-integration-960.avif'
import integration960Webp from '../assets/media/trial/system-integration-960.webp'
import integration1280Avif from '../assets/media/trial/system-integration-1280.avif'
import integration1280Webp from '../assets/media/trial/system-integration-1280.webp'
import integration1600Avif from '../assets/media/trial/system-integration-1600.avif'
import integration1600Webp from '../assets/media/trial/system-integration-1600.webp'
import undergroundControlRoom640Avif from '../assets/media/trial/underground-control-room-640.avif'
import undergroundControlRoom640Webp from '../assets/media/trial/underground-control-room-640.webp'
import undergroundControlRoom960Avif from '../assets/media/trial/underground-control-room-960.avif'
import undergroundControlRoom960Webp from '../assets/media/trial/underground-control-room-960.webp'
import undergroundControlRoom1280Avif from '../assets/media/trial/underground-control-room-1280.avif'
import undergroundControlRoom1280Webp from '../assets/media/trial/underground-control-room-1280.webp'
import undergroundControlRoom1600Avif from '../assets/media/trial/underground-control-room-1600.avif'
import undergroundControlRoom1600Webp from '../assets/media/trial/underground-control-room-1600.webp'
import videoInspection640Avif from '../assets/media/trial/video-inspection-640.avif'
import videoInspection640Webp from '../assets/media/trial/video-inspection-640.webp'
import videoInspection960Avif from '../assets/media/trial/video-inspection-960.avif'
import videoInspection960Webp from '../assets/media/trial/video-inspection-960.webp'
import videoInspection1280Avif from '../assets/media/trial/video-inspection-1280.avif'
import videoInspection1280Webp from '../assets/media/trial/video-inspection-1280.webp'
import videoInspection1600Avif from '../assets/media/trial/video-inspection-1600.avif'
import videoInspection1600Webp from '../assets/media/trial/video-inspection-1600.webp'
import type { SiteFooterConfig } from './site'

export type TrialSceneOverlay = {
  label: string
  value: string
  status: string
}

export type TrialSceneFeature = {
  title: string
  description: string
}

export type TrialSceneMedia =
  | {
      kind: 'placeholder'
      hue: number
    }
  | {
      kind: 'image'
      src: string
      alt: string
      avif?: string
      webp?: string
      overlay?: TrialSceneOverlay
      objectPosition?: string
    }

export interface TrialScene {
  id: string
  slug: string
  title: string
  description: string
  features: readonly TrialSceneFeature[]
  media: TrialSceneMedia
}

function srcset(entries: readonly [string, number][]) {
  return entries.map(([source, width]) => `${source} ${width}w`).join(', ')
}

export function trialScenePath(slug: string): string {
  return `/trial/${slug}`
}

const undergroundControlRoomWebp = srcset([
  [undergroundControlRoom640Webp, 640],
  [undergroundControlRoom960Webp, 960],
  [undergroundControlRoom1280Webp, 1280],
  [undergroundControlRoom1600Webp, 1600],
])
const undergroundControlRoomAvif = srcset([
  [undergroundControlRoom640Avif, 640],
  [undergroundControlRoom960Avif, 960],
  [undergroundControlRoom1280Avif, 1280],
  [undergroundControlRoom1600Avif, 1600],
])
const extractionVisualizationWebp = srcset([
  [extractionVisualization640Webp, 640],
  [extractionVisualization960Webp, 960],
  [extractionVisualization1280Webp, 1280],
  [extractionVisualization1600Webp, 1600],
])
const extractionVisualizationAvif = srcset([
  [extractionVisualization640Avif, 640],
  [extractionVisualization960Avif, 960],
  [extractionVisualization1280Avif, 1280],
  [extractionVisualization1600Avif, 1600],
])
const drillingPlanWebp = srcset([
  [drillingPlan640Webp, 640],
  [drillingPlan960Webp, 960],
  [drillingPlan1280Webp, 1280],
  [drillingPlan1600Webp, 1600],
])
const drillingPlanAvif = srcset([
  [drillingPlan640Avif, 640],
  [drillingPlan960Avif, 960],
  [drillingPlan1280Avif, 1280],
  [drillingPlan1600Avif, 1600],
])
const alarmResponseWebp = srcset([
  [alarmResponse640Webp, 640],
  [alarmResponse960Webp, 960],
  [alarmResponse1280Webp, 1280],
  [alarmResponse1600Webp, 1600],
])
const alarmResponseAvif = srcset([
  [alarmResponse640Avif, 640],
  [alarmResponse960Avif, 960],
  [alarmResponse1280Avif, 1280],
  [alarmResponse1600Avif, 1600],
])
const videoInspectionWebp = srcset([
  [videoInspection640Webp, 640],
  [videoInspection960Webp, 960],
  [videoInspection1280Webp, 1280],
  [videoInspection1600Webp, 1600],
])
const videoInspectionAvif = srcset([
  [videoInspection640Avif, 640],
  [videoInspection960Avif, 960],
  [videoInspection1280Avif, 1280],
  [videoInspection1600Avif, 1600],
])
const integrationWebp = srcset([
  [integration640Webp, 640],
  [integration960Webp, 960],
  [integration1280Webp, 1280],
  [integration1600Webp, 1600],
])
const integrationAvif = srcset([
  [integration640Avif, 640],
  [integration960Avif, 960],
  [integration1280Avif, 1280],
  [integration1600Avif, 1600],
])

export const trialScenes: readonly TrialScene[] = [
  {
    id: 'trial-scene-01',
    slug: 'underground-control-room',
    title: '地下矿山设备集中监控',
    description:
      '将设备状态、关键参数与通讯在线情况汇集到统一监控视图，帮助值守人员快速掌握地下矿山设备运行态势。',
    features: [
      {
        title: '状态集中呈现',
        description: '统一汇集设备状态、关键参数与在线信息，减少在不同画面间反复查找。',
      },
      {
        title: '运行概况总览',
        description: '在同一视图查看重点设备运行情况，快速识别需要关注的状态变化。',
      },
      {
        title: '通讯状态识别',
        description: '清晰呈现在线设备与通讯状态，便于及时发现并排查连接问题。',
      },
    ],
    media: {
      kind: 'image',
      src: undergroundControlRoom1600Webp,
      webp: undergroundControlRoomWebp,
      avif: undergroundControlRoomAvif,
      alt: '虚构地下矿山控制环境与 Edge 平台设备状态信息叠层',
      overlay: { label: '在线设备', value: '24 / 24', status: '稳定运行' },
      objectPosition: '72% 50%',
    },
  },
  {
    id: 'trial-scene-02',
    slug: 'extraction-visualization',
    title: '采掘过程可视化',
    description:
      '将作业流程、设备动作和关键数据组织为直观的 HMI 画面，帮助现场人员理解采掘过程并辅助调度。',
    features: [
      {
        title: '作业流程可视化',
        description: '以 HMI 画面组织采掘流程与设备动作，让现场过程更直观。',
      },
      {
        title: '关键数据同屏',
        description: '将关键数据与现场操作信息集中呈现，减少信息切换。',
      },
      {
        title: '调度决策辅助',
        description: '结合过程状态与现场数据，为操作和调度提供清晰参考。',
      },
    ],
    media: {
      kind: 'image',
      src: extractionVisualization1600Webp,
      webp: extractionVisualizationWebp,
      avif: extractionVisualizationAvif,
      alt: '虚构地下采掘作业场景与 Edge 平台过程信息叠层',
      overlay: { label: '作业进度', value: '68%', status: '数据同步' },
      objectPosition: '30% 52%',
    },
  },
  {
    id: 'trial-scene-03',
    slug: 'drilling-plan-tracking',
    title: '钻孔计划与进度跟踪',
    description:
      '汇集孔位、钻深、姿态和进度信息，帮助作业人员查看凿岩计划并持续跟踪现场执行情况。',
    features: [
      {
        title: '钻孔参数汇集',
        description: '集中呈现孔位、钻深、姿态与进度信息，形成统一的作业视图。',
      },
      {
        title: '计划过程跟踪',
        description: '对照凿岩计划查看现场执行过程，掌握每项任务的当前状态。',
      },
      {
        title: '进度持续同步',
        description: '保持计划与现场进度信息同步，便于及时了解作业变化。',
      },
    ],
    media: {
      kind: 'image',
      src: drillingPlan1600Webp,
      webp: drillingPlanWebp,
      avif: drillingPlanAvif,
      alt: '虚构地下钻孔作业场景与 Edge 平台计划信息叠层',
      overlay: { label: '计划跟踪', value: '12 个孔位', status: '同步中' },
      objectPosition: '62% 52%',
    },
  },
  {
    id: 'trial-scene-04',
    slug: 'alarm-response',
    title: '设备故障与报警处置',
    description:
      '通过报警规则统一呈现等级、状态、确认与历史信息，帮助现场人员快速了解并处置设备异常。',
    features: [
      {
        title: '报警规则配置',
        description: '按设备和业务需要配置报警规则，并依据等级集中呈现。',
      },
      {
        title: '报警闭环查看',
        description: '统一查看报警状态、确认过程与历史记录，保持处置信息连贯。',
      },
      {
        title: '故障快速定位',
        description: '结合报警详情与设备状态，辅助现场人员定位需要处理的异常。',
      },
    ],
    media: {
      kind: 'image',
      src: alarmResponse1600Webp,
      webp: alarmResponseWebp,
      avif: alarmResponseAvif,
      alt: '虚构矿山设备作业区与 Edge 平台报警信息叠层',
      overlay: { label: '报警摘要', value: '03 条', status: '待确认' },
      objectPosition: '70% 52%',
    },
  },
  {
    id: 'trial-scene-05',
    slug: 'video-inspection',
    title: '井下实时视频巡检',
    description:
      '将 WebRTC、HLS 或 FLV 视频与设备状态同屏呈现，帮助巡检人员远程了解井下现场情况。',
    features: [
      {
        title: '多协议视频接入',
        description: '支持接入 WebRTC、HLS 或 FLV 视频，统一承载现场画面。',
      },
      {
        title: '视频状态同屏',
        description: '将实时视频与设备状态放在同一画面，便于关联查看。',
      },
      {
        title: '远程现场巡检',
        description: '通过远程画面了解井下现场，为日常巡检提供直观信息。',
      },
    ],
    media: {
      kind: 'image',
      src: videoInspection1600Webp,
      webp: videoInspectionWebp,
      avif: videoInspectionAvif,
      alt: '虚构井下巷道与 Edge 平台实时视频巡检信息叠层',
      overlay: { label: '视频通道', value: '06 路', status: '在线' },
      objectPosition: '28% 48%',
    },
  },
  {
    id: 'trial-scene-06',
    slug: 'system-integration',
    title: '多系统数据接入与集成',
    description:
      '通过设备驱动、模型点表、数据集、API 和适配器连接既有设备与应用，形成一致的数据接入方式。',
    features: [
      {
        title: '设备驱动接入',
        description: '通过设备驱动连接既有设备，将现场数据纳入统一接入体系。',
      },
      {
        title: '数据统一组织',
        description: '使用模型点表、数据集与 API 组织数据，保持信息结构清晰。',
      },
      {
        title: '系统能力扩展',
        description: '借助适配器连接既有应用，并为后续系统集成预留扩展空间。',
      },
    ],
    media: {
      kind: 'image',
      src: integration1600Webp,
      webp: integrationWebp,
      avif: integrationAvif,
      alt: '虚构矿山设备基础设施与 Edge 平台系统集成信息叠层',
      overlay: { label: '数据链路', value: '04 类', status: '已接入' },
      objectPosition: '72% 52%',
    },
  },
]

export function hasConfiguredTrialContact(footer: SiteFooterConfig) {
  return [footer.email, footer.phone, footer.wechat].some((value) => Boolean(value?.trim()))
}
