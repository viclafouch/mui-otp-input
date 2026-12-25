import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MuiOtpInput } from './index'

describe('components/MuiOtpInput on the server', () => {
  it('should render its value without a browser', () => {
    const html = renderToString(
      <MuiOtpInput name="code" defaultValue="1234" groups={[2, 2]} />
    )

    expect(html).toContain('name="code" value="1234"')
  })
})
