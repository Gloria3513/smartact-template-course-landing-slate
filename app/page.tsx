import content from '../content.json'

type WhyPoint = { title: string; desc: string }
type CurriculumItem = { n: number; title: string; desc: string }
type Instructor = { name: string; bio: string }
type ClassInfo = { date: string; time: string; location: string; fee: string; capacity: string }
type Contact = { email: string; phone: string }
type Content = {
  courseName: string
  tagline: string
  highlights: string[]
  whyPoints: WhyPoint[]
  curriculum: CurriculumItem[]
  instructor: Instructor
  classInfo: ClassInfo
  applyUrl: string
  contact: Contact
}

const c = content as Content

export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', color: '#1a1a1a' }}>
      {/* Hero */}
      <section
        style={{ backgroundColor: 'var(--color-primary)', color: '#ffffff', padding: '80px 16px' }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>
            {c.courseName}
          </h1>
          {c.tagline && (
            <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', marginBottom: '32px', opacity: 0.9 }}>
              {c.tagline}
            </p>
          )}
          {c.highlights && c.highlights.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '40px' }}>
              {c.highlights.map((h, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: 'var(--color-accent)',
                    color: '#1a1a1a',
                    padding: '6px 16px',
                    borderRadius: '999px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
          )}
          {c.applyUrl && (
            <a
              href={c.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--color-accent)',
                color: '#1a1a1a',
                padding: '14px 40px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '1rem',
                textDecoration: 'none',
              }}
            >
              지금 신청하기
            </a>
          )}
        </div>
      </section>

      {/* Why */}
      {c.whyPoints && c.whyPoints.length > 0 && (
        <section style={{ backgroundColor: '#f9fafb', padding: '64px 16px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '40px', color: 'var(--color-primary)' }}>
              이 수업이 특별한 이유
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
              {c.whyPoints.map((wp, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '2px solid var(--color-primary)',
                    borderRadius: '12px',
                    padding: '28px 24px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-accent)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.25rem' }}>
                    {i + 1}
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px', color: 'var(--color-primary)' }}>{wp.title}</h3>
                  {wp.desc && <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: 1.6 }}>{wp.desc}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curriculum */}
      {c.curriculum && c.curriculum.length > 0 && (
        <section style={{ backgroundColor: '#ffffff', padding: '64px 16px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '40px', color: 'var(--color-primary)' }}>
              커리큘럼
            </h2>
            <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {c.curriculum.map((item) => (
                <li
                  key={item.n}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    padding: '20px',
                    borderRadius: '10px',
                    backgroundColor: '#f9fafb',
                    borderLeft: '4px solid var(--color-accent)',
                  }}
                >
                  <span
                    style={{
                      minWidth: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-primary)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      flexShrink: 0,
                    }}
                  >
                    {item.n}
                  </span>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px', color: '#1a1a1a' }}>{item.title}</p>
                    {item.desc && <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.desc}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Instructor */}
      {c.instructor && c.instructor.name && (
        <section style={{ backgroundColor: '#f9fafb', padding: '64px 16px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '32px', color: 'var(--color-primary)' }}>
              강사 소개
            </h2>
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                padding: '36px 32px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                display: 'inline-block',
                maxWidth: '500px',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  margin: '0 auto 16px',
                }}
              >
                {c.instructor.name.charAt(0)}
              </div>
              <p style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '8px', color: 'var(--color-primary)' }}>
                {c.instructor.name} 강사
              </p>
              {c.instructor.bio && (
                <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: 1.7 }}>{c.instructor.bio}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Class Info */}
      {c.classInfo && (
        <section style={{ backgroundColor: '#ffffff', padding: '64px 16px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '40px', color: 'var(--color-primary)' }}>
              수업 정보
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1rem' }}>
              <tbody>
                {[
                  { label: '날짜', value: c.classInfo.date },
                  { label: '시간', value: c.classInfo.time },
                  { label: '장소', value: c.classInfo.location },
                  { label: '수강료', value: c.classInfo.fee },
                  { label: '정원', value: c.classInfo.capacity },
                ]
                  .filter((row) => row.value)
                  .map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td
                        style={{
                          padding: '14px 16px',
                          fontWeight: 700,
                          color: 'var(--color-primary)',
                          width: '100px',
                          backgroundColor: '#f9fafb',
                        }}
                      >
                        {row.label}
                      </td>
                      <td style={{ padding: '14px 16px', color: '#333' }}>{row.value}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* CTA */}
      {c.applyUrl && (
        <section
          style={{ backgroundColor: 'var(--color-primary)', padding: '64px 16px', textAlign: 'center' }}
        >
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ color: '#ffffff', fontSize: '1.75rem', fontWeight: 700, marginBottom: '12px' }}>
              지금 바로 신청하세요
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '32px', fontSize: '1rem' }}>
              선착순 마감되기 전에 자리를 확보하세요.
            </p>
            <a
              href={c.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--color-accent)',
                color: '#1a1a1a',
                padding: '16px 48px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '1.1rem',
                textDecoration: 'none',
              }}
            >
              신청서 작성하기
            </a>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{ backgroundColor: '#1a1a1a', color: '#aaa', padding: '32px 16px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {c.contact && (
            <div style={{ marginBottom: '12px', fontSize: '0.9rem' }}>
              {c.contact.email && <span style={{ marginRight: '16px' }}>{c.contact.email}</span>}
              {c.contact.phone && <span>{c.contact.phone}</span>}
            </div>
          )}
          <p style={{ fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} {c.courseName}. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
