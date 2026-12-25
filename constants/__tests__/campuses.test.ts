import { CAMPUSES } from '@/constants/campuses';
import { campusMapHtml } from '@/constants/campus-map-html';
import { UNIVERSITIES } from '@/constants/universities';

describe('CAMPUSES', () => {
  it('has one pin for every university', () => {
    expect(CAMPUSES.map((c) => c.name).sort()).toEqual(UNIVERSITIES.map((u) => u.title).sort());
  });

  it('keeps every pin inside Łódź', () => {
    for (const { latitude, longitude } of CAMPUSES) {
      expect(latitude).toBeGreaterThan(51.68);
      expect(latitude).toBeLessThan(51.86);
      expect(longitude).toBeGreaterThan(19.32);
      expect(longitude).toBeLessThan(19.64);
    }
  });

  it.each([true, false])('puts every campus on the map (interactive: %s)', (interactive) => {
    const html = campusMapHtml({ interactive });
    for (const { name } of CAMPUSES) expect(html).toContain(name);
  });
});
