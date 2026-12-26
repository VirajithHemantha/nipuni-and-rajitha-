/** Single source of truth for the wedding details used across the site and /admin. */
export const wedding = {
  bride: 'Nipuni',
  groom: 'Rajitha',
  parents: 'Udeni & Ajith',

  // 4.00 PM Sri Lanka time, so the countdown is right for guests in any timezone.
  date: new Date('2027-01-27T16:00:00+05:30'),
  dateLong: 'January 27, 2027',
  dateDots: '27 . 01 . 2027',
  dayAndDate: 'Wednesday, January 27',
  monthYear: 'January 2027',
  year: 'Two Thousand Twenty Seven',
  time: '04:00 PM',

  venue: 'Paddyway Resort',
  venueArea: 'Arugam Bay',
  mapLink: 'https://maps.app.goo.gl/GFTaGjVAK54FNvhG8',
  mapQuery: 'Paddyway Resort, Al Aksha School Rd, Arugam Bay 32500',

  // Google Apps Script web app URL (ends in /exec). See google-apps-script/SETUP.md.
  formEndpoint:
    'https://script.google.com/macros/s/AKfycbwrwksYI3MzrC_vDznPyHyA5wtnX18IcyNOqrHbruNKt1ik3U4U1sYLtNcQ3suoqfXP/exec',
};
