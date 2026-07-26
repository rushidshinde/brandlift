<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" 
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform" 
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  
  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>XML Sitemap</title>
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f6f7f9;
            color: #1f2937;
          }
          .sitemap-wrapper {
            width: 100%;
            max-width: 1400px;
            margin: 0 auto;
            padding: 60px 24px;
          }
          .sitemap-header { margin-bottom: 32px; }
          .sitemap-header h1 {
            margin: 0 0 10px;
            font-size: 32px;
            line-height: 1.2;
            font-weight: 700;
            color: #111827;
          }
          .sitemap-header p {
            margin: 0;
            font-size: 15px;
            line-height: 1.6;
            color: #6b7280;
          }
          .sitemap-table-wrapper {
            width: 100%;
            background: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
          }
          .table-scroll { width: 100%; overflow-x: auto; }
          .sitemap-table {
            width: 100%;
            min-width: 900px;
            border-collapse: collapse;
            text-align: left;
          }
          .sitemap-table th {
            padding: 16px 20px;
            background: #f9fafb;
            border-bottom: 1px solid #e5e7eb;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #6b7280;
            white-space: nowrap;
          }
          .sitemap-table td {
            padding: 18px 20px;
            border-bottom: 1px solid #f0f1f3;
            font-size: 14px;
            vertical-align: top;
          }
          .sitemap-table tbody tr:hover { background: #fafafa; }
          .url-link {
            display: inline-block;
            max-width: 380px;
            color: #2563eb;
            font-weight: 500;
            text-decoration: none;
            overflow-wrap: anywhere;
          }
          .url-link:hover { text-decoration: underline; }
          .hreflang-list {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            min-width: 180px;
          }
          .hreflang-item {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 4px 8px;
            background: #f3f4f6;
            border-radius: 5px;
            font-size: 12px;
            color: #374151;
            text-decoration: none;
            white-space: nowrap;
          }
          .language-badge {
            display: inline-flex;
            padding: 5px 9px;
            border-radius: 5px;
            background: #eff6ff;
            color: #1d4ed8;
            font-size: 12px;
            font-weight: 600;
          }
          .last-updated { color: #4b5563; white-space: nowrap; }
          .frequency { color: #4b5563; white-space: nowrap; }
          .priority { font-weight: 600; color: #111827; }
          @media (max-width: 900px) {
            .sitemap-wrapper { padding: 40px 16px; }
            .sitemap-header h1 { font-size: 28px; }
          }
        </style>
      </head>
      <body>
        <main class="sitemap-wrapper">
          <header class="sitemap-header">
            <h1>XML Sitemap</h1>
            <p>
              This sitemap contains all indexable pages and their available language versions, alternate links, and metadata.
            </p>
          </header>

          <section class="sitemap-table-wrapper">
            <div class="table-scroll">
              <table class="sitemap-table">
                <thead>
                  <tr>
                    <th>URL</th>
                    <th>Language</th>
                    <th>Hreflang</th>
                    <th>Last Updated</th>
                    <th>Change Frequency</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td>
                        <a href="{sitemap:loc}" class="url-link">
                          <xsl:value-of select="sitemap:loc"/>
                        </a>
                      </td>
                      <td>
                        <span class="language-badge">en-IN</span>
                      </td>
                      <td>
                        <div class="hreflang-list">
                          <xsl:for-each select="xhtml:link">
                            <a href="{@href}" class="hreflang-item">
                              <xsl:value-of select="@hreflang"/>
                            </a>
                          </xsl:for-each>
                        </div>
                      </td>
                      <td>
                        <span class="last-updated">
                          <xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/>
                        </span>
                      </td>
                      <td>
                        <span class="frequency">
                          <xsl:choose>
                            <xsl:when test="sitemap:changefreq"><xsl:value-of select="sitemap:changefreq"/></xsl:when>
                            <xsl:otherwise>weekly</xsl:otherwise>
                          </xsl:choose>
                        </span>
                      </td>
                      <td>
                        <span class="priority">
                          <xsl:choose>
                            <xsl:when test="sitemap:priority"><xsl:value-of select="sitemap:priority"/></xsl:when>
                            <xsl:otherwise>0.8</xsl:otherwise>
                          </xsl:choose>
                        </span>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
