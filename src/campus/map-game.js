/* cut from the game files 22-events-minigames-maps.js and 23-campus-map.js by export.py */
const MAPLBL = [
    ['CLIFTON HEIGHTS', 70, 420],
    ['BURNET WOODS', ...UCD.lbl['Burnet Woods']],
    ['CAMPUS GREEN', ...UCD.lbl['Campus Green']],
    ['ATHLETICS', UCD.stad.cx + 60, UCD.stad.cz + 40],
    ['U-SQUARE', 420, 616],
    ['LAKE DISTRICT', 70, 1190],
    ['CAMP HOLLOW', 400, 1155],
    ['Mirror Pond', 250, 1205],
    ['Clifton Ave', 150, 467],
    ['Calhoun St', 300, 582],
    ['MLK Dr', ...UCD.lbl['MLK Dr']],
    ['Jefferson Ave', ...UCD.lbl['Jefferson Ave']],
    ['Corry Blvd', ...UCD.lbl['Corry Blvd']],
    ['MainStreet', ...UCD.lbl['MainStreet']],
    ['Bearcats Commons', ...UCD.lbl['Bearcats Commons']],
    ['Sigma Sigma Commons', ...UCD.lbl['Sigma Sigma Commons']]
];

function prerenderMap()
{
    const c = document.createElement('canvas');
    c.width = WW * 2;
    c.height = WD * 2;
    const q = c.getContext('2d');
    q.scale(2, 2);
    q.fillStyle = '#3f6a32';
    q.fillRect(0, 0, WW, WD);
    q.fillStyle = '#14182a';
    q.fillRect(0, OD, WW, WD - OD);
    q.fillStyle = '#365c2c';
    q.fillRect(0, 540 + LZ, 700, 310);
    q.fillStyle = '#2f5a2a';
    q.fillRect(150, 6, 250, 55);
    const pl = (p, w, c) =>
    {
        q.strokeStyle = c;
        q.lineWidth = w;
        q.lineJoin = 'round';
        q.beginPath();
        p.forEach(([x, z], i) => i ? q.lineTo(x, z) : q.moveTo(x, z));
        q.stroke()
    };
    q.fillStyle = '#b9a07e';
    PT.forEach(p =>
    {
        if (p.rings)
        {
            q.fillStyle = p.c;
            q.beginPath();
            for (const r of p.rings) r.forEach(([x, z], i) => i ? q.lineTo(x, z) : q.moveTo(x, z));
            q.fill('evenodd');
            q.fillStyle = '#b9a07e'
        }
        else if (p.poly) pl(p.poly, p.w, p.c);
        else q.fillRect(p[0], p[1], p[2] - p[0], p[3] - p[1])
    });
    RD.forEach(r =>
    {
        if (r.poly)
        {
            pl(r.poly, r.w + 4.4, '#a9a39a');
            return
        }
        const hz = r[2] - r[0] > r[3] - r[1];
        q.fillStyle = '#a9a39a';
        q.fillRect(r[0] - (hz ? 0 : 2.2), r[1] - (hz ? 2.2 : 0), r[2] - r[0] + (hz ? 0 : 4.4), r[3] - r[1] + (hz ? 4.4 : 0))
    });
    q.fillStyle = '#4f5157';
    RD.forEach(r =>
    {
        if (r.poly) pl(r.poly, r.w, '#4f5157');
        else
        {
            q.fillStyle = '#4f5157';
            q.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1])
        }
    });
    q.strokeStyle = '#4f5157';
    q.lineWidth = TK.w * 2;
    q.beginPath();
    q.ellipse(TK.x, TK.z, TK.rx, TK.rz, 0, 0, TAU);
    q.stroke();
    q.fillStyle = '#d6c49a';
    q.beginPath();
    q.ellipse(LK.x, LK.z, LK.rx + 3, LK.rz + 3, 0, 0, TAU);
    q.fill();
    q.fillStyle = '#3d7fa6';
    q.beginPath();
    q.ellipse(LK.x, LK.z, LK.rx, LK.rz, 0, 0, TAU);
    q.fill();
    q.fillStyle = '#8a6440';
    q.fillRect(68, 580 + LZ, 4, 22);
    for (const [px, pz, rx, rz] of HOLLOW_W)
    {
        q.fillStyle = '#d6c49a';
        q.beginPath();
        q.ellipse(px, pz, rx + 2.5, rz + 2.5, 0, 0, TAU);
        q.fill();
        q.fillStyle = '#3d7fa6';
        q.beginPath();
        q.ellipse(px, pz, rx, rz, 0, 0, TAU);
        q.fill()
    }
    q.fillStyle = '#b9a07e';
    for (const r of HOLLOW_T) q.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
    q.fillStyle = '#8a6440';
    for (const r of HOLLOW_D) q.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
    q.fillStyle = '#2b4f24';
    for (const [x, z, s] of TREES)
    {
        q.beginPath();
        q.arc(x, z, 1.5 * s, 0, TAU);
        q.fill()
    }
    q.fillStyle = '#c9c1ad';
    q.beginPath();
    q.arc(FOUNT[0], FOUNT[1], 5, 0, TAU);
    q.fill();
    q.fillStyle = '#3a7ea8';
    q.beginPath();
    q.arc(FOUNT[0], FOUNT[1], 4, 0, TAU);
    q.fill();
    for (const b of B)
    {
        if (b.poly)
        {
            const pp = (o) =>
            {
                q.beginPath();
                b.poly.forEach(([x, z], i) => i ? q.lineTo(x + o, z + o) : q.moveTo(x + o, z + o));
                q.closePath()
            };
            pp(.8);
            q.fillStyle = 'rgba(0,0,0,.35)';
            q.fill();
            pp(0);
            q.fillStyle = b.mc || '#8a7f70';
            q.fill();
            q.strokeStyle = '#1e1b17';
            q.lineWidth = .5;
            q.stroke();
            continue
        }
        q.fillStyle = 'rgba(0,0,0,.35)';
        q.fillRect(b.x0 + .8, b.z0 + .8, b.x1 - b.x0, b.z1 - b.z0);
        q.fillStyle = b.mc || '#8a7f70';
        q.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0);
        q.strokeStyle = '#1e1b17';
        q.lineWidth = .5;
        q.strokeRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0)
    }
    q.strokeStyle = '#15171b';
    q.lineWidth = .7;
    for (const f of FENCES)
    {
        q.beginPath();
        q.moveTo(f[0], f[1]);
        q.lineTo(f[2], f[3]);
        q.stroke()
    }
    for (const id in INT)
    {
        const I = INT[id];
        q.fillStyle = '#7a6248';
        q.fillRect(I.x0, I.z0, I.w, I.d);
        q.strokeStyle = '#efe6d2';
        q.lineWidth = .7;
        for (const w of I.walls)
        {
            q.beginPath();
            q.moveTo(w[0], w[1]);
            q.lineTo(w[2], w[3]);
            q.stroke()
        }
        q.fillStyle = '#ffd060';
        q.fillRect(I.x0 + I.w / 2 - 1.5, I.z1 - 1.2, 3, 1.2)
    }
    return c
}

const HBTYP = {
    university: 'Academic building',
    dormitory: 'Residence hall',
    library: 'Library',
    school: 'School',
    college: 'College building',
    apartments: 'Apartments',
    retail: 'Shops',
    commercial: 'Offices',
    office: 'Offices',
    hotel: 'Hotel',
    church: 'Church',
    parking: 'Parking garage',
    stadium: 'Stadium',
    sports_centre: 'Athletics',
    hospital: 'Hospital',
    house: 'House',
    residential: 'Residences',
    civic: 'Civic building',
    public: 'Public building',
    garage: 'Garage'
};
const BLDINFO = {
    'Rhodes Hall': ['Engineering', 'The College of Engineering and Applied Science: labs, design studios and lecture rooms. Look for the train-car roof.'],
    'Mantei Center': ['Engineering Research', 'The Engineering Research Center: high-bay research labs under barrel-vaulted roofs.'],
    'Baldwin Hall': ['Engineering', 'Classic engineering classrooms and faculty offices behind the Ionic portico.'],
    'Zimmer Hall': ['Lecture Halls', 'Big auditorium classrooms; its roof plaza is a walkable campus shortcut.'],
    'Lindner Center': ['Athletics · Hall of Fame', 'The Richard E. Lindner Varsity Village: the Bearcats Hall of Fame, coaches\' offices and academic support for athletes.'],
    'Carl H. Lindner Hall': ['Business', 'The Lindner College of Business: trading floor, case rooms and a sunny cafe atrium.'],
    'Langsam Library': ['Main Library', 'Walter C. Langsam Library: stacks, quiet floors and a 24-hour study space.'],
    'Blegen Library': ['Library & Archives', 'Rare books, university archives and a reading room.'],
    'Tangeman University Center': ['Student Union', 'TUC: food court, bookstore, student offices and WHRG campus radio under the clock tower.'],
    'Steger Student Life Center': ['Student Life', 'Student organizations, Greek life offices and meeting rooms along MainStreet.'],
    'Van Wormer Hall': ['Administration', 'The Dean of Students and the university\'s oldest offices, under the dome.'],
    'Arts & Sciences Hall': ['Arts & Sciences', 'McMicken College of Arts & Sciences: economics, history and language classrooms.'],
    'Rieveschl Hall': ['Sciences', 'Chemistry and biology teaching labs; the rooftop vents are nicknamed the robots.'],
    'Old Chemistry': ['Arts & Sciences', 'A brick classic housing A&S departments and classrooms.'],
    'Swift Hall': ['Classrooms', 'General-purpose lecture halls and classrooms off McMicken Commons.'],
    'Braunstein Hall': ['Physics', 'Physics labs and classrooms.'],
    'Hughes Correctional Institute': ['Correctional Institute for Adults', 'Hughes Correctional Institute, a private facility that rehabilitates and disciplines adults with serious behavioral problems, housed in a 1910 Tudor Gothic pile with a 145-ft tower and gargoyles for every subject. Lights out at ten. Visitors sign in at the front window.'],
    'Geology-Physics Building': ['Geology & Physics', 'Geology collections, physics labs and lecture rooms.'],
    'College of Law': ['Law School', 'The College of Law: courtrooms, a law library and seminar rooms.'],
    'Teachers College': ['Education', 'The College of Education (CECH): classrooms and the education library.'],
    'Dyer Hall': ['Education', 'Education and human services classrooms and offices.'],
    'Alms Building': ['Architecture & Planning', 'DAAP studios for architecture and planning.'],
    'DAAP Addition': ['Design, Art & Architecture', 'Aronoff Center (DAAP): studios, galleries and workshops.'],
    'Aronoff Center (DAAP)': ['Design, Art & Architecture', 'Aronoff Center (DAAP): studios, galleries and workshops.'],
    'Corbett Center for the Performing Arts': ['Music · CCM', 'College-Conservatory of Music: concert halls, rehearsal rooms and practice studios.'],
    'Mary Emery Hall': ['Music · CCM', 'CCM practice rooms and studios on the plaza.'],
    'Memorial Hall': ['Music · CCM', 'The castle of CCM Village: rehearsal halls and faculty studios.'],
    'Dieterle Vocal Arts Center': ['Opera · CCM', 'Voice and opera studios for CCM singers.'],
    'Nippert West Pavilion': ['Football · Suites', 'Nippert Stadium\'s glass West Pavilion: club seats, suites and the press box.'],
    'Armory Fieldhouse': ['Athletics', 'Indoor practice fieldhouse for Bearcat teams.'],
    'Campus Recreation Center': ['Recreation & Gym', 'The CRC: gym, pools, climbing wall, dining and the flag football sign-up.'],
    'Fifth Third Arena': ['Basketball', 'Home of Bearcats basketball.'],
    'Edwards Center': ['Admissions & Services', 'Admissions, the registrar and student services.'],
    'University Pavilion': ['Student Services', 'Advising and student service offices beside the commons.'],
    'Marian Spencer Hall': ['Residence Hall', 'Dorm rooms with dining on the ground floor.'],
    'Gatehouse': ['Campus Gate', 'The Clifton Avenue gatehouse.'],
    'Crossroads Uptown': ['Church', 'A church community in Corryville.'],
    'The Lodge': ['Lake Lodge', 'Off-campus lodge by the lake.'],
    'Boathouse': ['Boathouse', 'Go-kart races down by the lake.']
};
