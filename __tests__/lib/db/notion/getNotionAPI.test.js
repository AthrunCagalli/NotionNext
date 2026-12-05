describe('getNotionAPI', () => {
  beforeEach(() => {
    jest.resetModules()
  })

  it.each([
    ['default', undefined, 'https://app.notion.com/api/v3'],
    [
      'configured',
      'https://example.notion.site/api/v3',
      'https://example.notion.site/api/v3'
    ]
  ])(
    'sets the %s Notion API host and User-Agent for notion-client',
    async (_hostType, configuredApiBaseUrl, expectedApiBaseUrl) => {
      const NotionAPI = jest.fn().mockImplementation(() => ({
        getPage: jest.fn().mockResolvedValue({})
      }))
      jest.doMock('notion-client', () => ({ NotionAPI }))
      jest.doMock('@/blog.config', () => ({
        API_BASE_URL: configuredApiBaseUrl
      }))

      const notionAPI = require('@/lib/db/notion/getNotionAPI').default
      await notionAPI.getPage('page-id')

      expect(NotionAPI).toHaveBeenCalledWith(
        expect.objectContaining({
          apiBaseUrl: expectedApiBaseUrl,
          ofetchOptions: {
            headers: {
              'User-Agent':
                'NotionNext (+https://github.com/NotionNext/NotionNext)'
            }
          }
        })
      )
    }
  )
})
