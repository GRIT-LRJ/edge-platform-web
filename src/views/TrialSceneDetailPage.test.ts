import { screen, within } from '@testing-library/vue'

import { renderApp } from '../test/renderApp'

describe('试用场景介绍页', () => {
  it.each([
    ['/trial/underground-control-room', '地下矿山设备集中监控', '状态集中呈现'],
    ['/trial/extraction-visualization', '采掘过程可视化', '作业流程可视化'],
    ['/trial/drilling-plan-tracking', '钻孔计划与进度跟踪', '钻孔参数汇集'],
    ['/trial/alarm-response', '设备故障与报警处置', '报警规则配置'],
    ['/trial/video-inspection', '井下实时视频巡检', '多协议视频接入'],
    ['/trial/system-integration', '多系统数据接入与集成', '设备驱动接入'],
  ])('打开 %s 展示对应的功能介绍页', async (path, title, featureTitle) => {
    const { container, router } = await renderApp(path)

    expect(router.currentRoute.value.path).toBe(path)
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeVisible()
    expect(screen.getByRole('heading', { level: 2, name: '功能介绍' })).toBeVisible()
    expect(screen.getByRole('heading', { level: 3, name: featureTitle })).toBeVisible()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    expect(container.querySelector('.trial-scene-visual-overlay')).toBeInTheDocument()
    const breadcrumb = screen.getByRole('navigation', { name: '页面路径' })
    expect(breadcrumb).toBeVisible()
    expect(within(breadcrumb).getByRole('link', { name: '试用' })).toHaveAttribute(
      'href',
      '/trial',
    )
    expect(screen.getByRole('link', { name: '返回试用页' })).toHaveAttribute('href', '/trial')
  })

  it('未知场景显示未找到提示并可返回试用页', async () => {
    await renderApp('/trial/not-a-real-scene')

    expect(screen.getByRole('heading', { level: 1, name: '未找到该功能介绍' })).toBeVisible()
    const breadcrumb = screen.getByRole('navigation', { name: '页面路径' })
    expect(within(breadcrumb).getByRole('link', { name: '试用' })).toHaveAttribute(
      'href',
      '/trial',
    )
    expect(screen.getByRole('link', { name: '返回试用页' })).toHaveAttribute('href', '/trial')
  })
})
