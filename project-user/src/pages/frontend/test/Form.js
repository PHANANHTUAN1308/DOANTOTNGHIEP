import React from "react";
import { Form } from "react-bootstrap";
import { Table } from "react-bootstrap";
import { InputGroup } from "react-bootstrap";
import { useState } from "react";
let data = [{
    "id": 1,
    "first_name": "Rafael",
    "last_name": "Penniell",
    "email": "rpenniell0@admin.ch",
    "gender": "Male",
    "phone": "294 832 4039"
  }, {
    "id": 2,
    "first_name": "Russ",
    "last_name": "Rootes",
    "email": "rrootes1@samsung.com",
    "gender": "Male",
    "phone": "966 423 3840"
  }, {
    "id": 3,
    "first_name": "Lucias",
    "last_name": "Epsley",
    "email": "lepsley2@exblog.jp",
    "gender": "Male",
    "phone": "726 613 4150"
  }, {
    "id": 4,
    "first_name": "Barney",
    "last_name": "Hessenthaler",
    "email": "bhessenthaler3@nba.com",
    "gender": "Male",
    "phone": "431 403 0062"
  }, {
    "id": 5,
    "first_name": "Elise",
    "last_name": "Nuschke",
    "email": "enuschke4@miitbeian.gov.cn",
    "gender": "Female",
    "phone": "773 686 1893"
  }, {
    "id": 6,
    "first_name": "Mattie",
    "last_name": "Goulborn",
    "email": "mgoulborn5@com.com",
    "gender": "Female",
    "phone": "213 787 0261"
  }, {
    "id": 7,
    "first_name": "Paige",
    "last_name": "Scrafton",
    "email": "pscrafton6@aol.com",
    "gender": "Male",
    "phone": "325 958 5621"
  }, {
    "id": 8,
    "first_name": "Stevana",
    "last_name": "Rivers",
    "email": "srivers7@ycombinator.com",
    "gender": "Female",
    "phone": "219 719 0049"
  }, {
    "id": 9,
    "first_name": "Joni",
    "last_name": "Daggett",
    "email": "jdaggett8@businessinsider.com",
    "gender": "Female",
    "phone": "916 525 3862"
  }, {
    "id": 10,
    "first_name": "Rabi",
    "last_name": "Smullin",
    "email": "rsmullin9@google.com.au",
    "gender": "Male",
    "phone": "484 673 5111"
  }, {
    "id": 11,
    "first_name": "Millie",
    "last_name": "Loache",
    "email": "mloachea@globo.com",
    "gender": "Female",
    "phone": "737 745 9120"
  }, {
    "id": 12,
    "first_name": "Burgess",
    "last_name": "Mogey",
    "email": "bmogeyb@51.la",
    "gender": "Male",
    "phone": "699 192 2661"
  }, {
    "id": 13,
    "first_name": "Brittani",
    "last_name": "Price",
    "email": "bpricec@cam.ac.uk",
    "gender": "Female",
    "phone": "203 386 7421"
  }, {
    "id": 14,
    "first_name": "Cobby",
    "last_name": "Scothorn",
    "email": "cscothornd@webmd.com",
    "gender": "Male",
    "phone": "509 981 3536"
  }, {
    "id": 15,
    "first_name": "Orbadiah",
    "last_name": "Philipps",
    "email": "ophilippse@epa.gov",
    "gender": "Male",
    "phone": "573 990 7851"
  }, {
    "id": 16,
    "first_name": "Babbette",
    "last_name": "Jaimez",
    "email": "bjaimezf@bluehost.com",
    "gender": "Female",
    "phone": "778 791 8556"
  }, {
    "id": 17,
    "first_name": "Rik",
    "last_name": "Hearst",
    "email": "rhearstg@nps.gov",
    "gender": "Male",
    "phone": "639 844 3052"
  }, {
    "id": 18,
    "first_name": "Wilma",
    "last_name": "Hinchon",
    "email": "whinchonh@uol.com.br",
    "gender": "Female",
    "phone": "666 969 3841"
  }, {
    "id": 19,
    "first_name": "Arline",
    "last_name": "Anetts",
    "email": "aanettsi@spotify.com",
    "gender": "Female",
    "phone": "745 265 4511"
  }, {
    "id": 20,
    "first_name": "Jourdain",
    "last_name": "Easby",
    "email": "jeasbyj@huffingtonpost.com",
    "gender": "Male",
    "phone": "654 202 7705"
  }, {
    "id": 21,
    "first_name": "Murial",
    "last_name": "Corish",
    "email": "mcorishk@infoseek.co.jp",
    "gender": "Female",
    "phone": "251 537 5675"
  }, {
    "id": 22,
    "first_name": "Hally",
    "last_name": "Fernandez",
    "email": "hfernandezl@webmd.com",
    "gender": "Female",
    "phone": "707 331 8795"
  }, {
    "id": 23,
    "first_name": "Pauly",
    "last_name": "Kivits",
    "email": "pkivitsm@yolasite.com",
    "gender": "Female",
    "phone": "594 884 9693"
  }, {
    "id": 24,
    "first_name": "Pancho",
    "last_name": "Kettlesing",
    "email": "pkettlesingn@163.com",
    "gender": "Male",
    "phone": "999 414 6059"
  }, {
    "id": 25,
    "first_name": "Lothaire",
    "last_name": "Kyncl",
    "email": "lkynclo@delicious.com",
    "gender": "Male",
    "phone": "875 375 8568"
  }, {
    "id": 26,
    "first_name": "Binky",
    "last_name": "Cansdell",
    "email": "bcansdellp@a8.net",
    "gender": "Male",
    "phone": "437 229 6490"
  }, {
    "id": 27,
    "first_name": "Cortie",
    "last_name": "Jakolevitch",
    "email": "cjakolevitchq@deviantart.com",
    "gender": "Male",
    "phone": "302 222 3893"
  }, {
    "id": 28,
    "first_name": "Phebe",
    "last_name": "Mauger",
    "email": "pmaugerr@china.com.cn",
    "gender": "Female",
    "phone": "821 288 5463"
  }, {
    "id": 29,
    "first_name": "Eimile",
    "last_name": "Skurm",
    "email": "eskurms@paypal.com",
    "gender": "Female",
    "phone": "627 438 5481"
  }, {
    "id": 30,
    "first_name": "Alie",
    "last_name": "Bulfield",
    "email": "abulfieldt@fastcompany.com",
    "gender": "Female",
    "phone": "547 699 8277"
  }, {
    "id": 31,
    "first_name": "Feliza",
    "last_name": "Bovis",
    "email": "fbovisu@marriott.com",
    "gender": "Female",
    "phone": "282 844 7568"
  }, {
    "id": 32,
    "first_name": "Danella",
    "last_name": "Karolewski",
    "email": "dkarolewskiv@people.com.cn",
    "gender": "Female",
    "phone": "190 367 6376"
  }, {
    "id": 33,
    "first_name": "Joyce",
    "last_name": "Croke",
    "email": "jcrokew@yolasite.com",
    "gender": "Female",
    "phone": "442 387 4086"
  }, {
    "id": 34,
    "first_name": "Doro",
    "last_name": "Amor",
    "email": "damorx@sitemeter.com",
    "gender": "Genderfluid",
    "phone": "567 374 5933"
  }, {
    "id": 35,
    "first_name": "Juliette",
    "last_name": "Smallbone",
    "email": "jsmallboney@ameblo.jp",
    "gender": "Female",
    "phone": "481 231 8074"
  }, {
    "id": 36,
    "first_name": "Dermot",
    "last_name": "Squirrel",
    "email": "dsquirrelz@blogs.com",
    "gender": "Non-binary",
    "phone": "628 528 1534"
  }, {
    "id": 37,
    "first_name": "Abbe",
    "last_name": "Weond",
    "email": "aweond10@wordpress.com",
    "gender": "Female",
    "phone": "641 432 8518"
  }, {
    "id": 38,
    "first_name": "Monti",
    "last_name": "Boram",
    "email": "mboram11@jigsy.com",
    "gender": "Male",
    "phone": "787 997 8777"
  }, {
    "id": 39,
    "first_name": "Valle",
    "last_name": "Jablonski",
    "email": "vjablonski12@huffingtonpost.com",
    "gender": "Male",
    "phone": "613 377 5429"
  }, {
    "id": 40,
    "first_name": "Sile",
    "last_name": "Doyle",
    "email": "sdoyle13@dropbox.com",
    "gender": "Female",
    "phone": "285 325 5372"
  }, {
    "id": 41,
    "first_name": "Cahra",
    "last_name": "Woodgate",
    "email": "cwoodgate14@hc360.com",
    "gender": "Female",
    "phone": "492 619 7867"
  }, {
    "id": 42,
    "first_name": "Nadya",
    "last_name": "Simpkin",
    "email": "nsimpkin15@deliciousdays.com",
    "gender": "Female",
    "phone": "788 296 4858"
  }, {
    "id": 43,
    "first_name": "Derrek",
    "last_name": "Tarry",
    "email": "dtarry16@google.pl",
    "gender": "Male",
    "phone": "957 157 6336"
  }, {
    "id": 44,
    "first_name": "Bonni",
    "last_name": "Ybarra",
    "email": "bybarra17@theglobeandmail.com",
    "gender": "Bigender",
    "phone": "568 579 2726"
  }, {
    "id": 45,
    "first_name": "Hollis",
    "last_name": "Risbie",
    "email": "hrisbie18@ask.com",
    "gender": "Bigender",
    "phone": "989 530 8976"
  }, {
    "id": 46,
    "first_name": "Anatol",
    "last_name": "Lethlay",
    "email": "alethlay19@nydailynews.com",
    "gender": "Male",
    "phone": "404 844 7791"
  }, {
    "id": 47,
    "first_name": "Tamma",
    "last_name": "MacTavish",
    "email": "tmactavish1a@gnu.org",
    "gender": "Female",
    "phone": "846 862 9624"
  }, {
    "id": 48,
    "first_name": "Auberon",
    "last_name": "Brik",
    "email": "abrik1b@answers.com",
    "gender": "Male",
    "phone": "349 708 0529"
  }, {
    "id": 49,
    "first_name": "Asher",
    "last_name": "McLauchlin",
    "email": "amclauchlin1c@soundcloud.com",
    "gender": "Male",
    "phone": "105 740 4091"
  }, {
    "id": 50,
    "first_name": "Roshelle",
    "last_name": "Muscott",
    "email": "rmuscott1d@seesaa.net",
    "gender": "Agender",
    "phone": "906 876 5046"
  }, {
    "id": 51,
    "first_name": "Ailbert",
    "last_name": "Rollins",
    "email": "arollins1e@hud.gov",
    "gender": "Male",
    "phone": "213 293 3379"
  }, {
    "id": 52,
    "first_name": "Ardis",
    "last_name": "Bales",
    "email": "abales1f@vistaprint.com",
    "gender": "Female",
    "phone": "674 179 3774"
  }, {
    "id": 53,
    "first_name": "Tess",
    "last_name": "Beardshall",
    "email": "tbeardshall1g@dropbox.com",
    "gender": "Genderfluid",
    "phone": "268 612 6124"
  }, {
    "id": 54,
    "first_name": "Duky",
    "last_name": "Curwood",
    "email": "dcurwood1h@go.com",
    "gender": "Male",
    "phone": "837 279 2624"
  }, {
    "id": 55,
    "first_name": "Rock",
    "last_name": "Barnshaw",
    "email": "rbarnshaw1i@ucla.edu",
    "gender": "Male",
    "phone": "628 257 2002"
  }, {
    "id": 56,
    "first_name": "Elke",
    "last_name": "Oret",
    "email": "eoret1j@yandex.ru",
    "gender": "Female",
    "phone": "989 433 2123"
  }, {
    "id": 57,
    "first_name": "Leontine",
    "last_name": "Dislee",
    "email": "ldislee1k@xing.com",
    "gender": "Female",
    "phone": "520 493 8586"
  }, {
    "id": 58,
    "first_name": "Ronni",
    "last_name": "Dryburgh",
    "email": "rdryburgh1l@artisteer.com",
    "gender": "Female",
    "phone": "976 791 2332"
  }, {
    "id": 59,
    "first_name": "Hettie",
    "last_name": "Emanuelov",
    "email": "hemanuelov1m@miitbeian.gov.cn",
    "gender": "Female",
    "phone": "561 229 0372"
  }, {
    "id": 60,
    "first_name": "Verina",
    "last_name": "McQuilliam",
    "email": "vmcquilliam1n@indiatimes.com",
    "gender": "Female",
    "phone": "887 795 3955"
  }, {
    "id": 61,
    "first_name": "Pate",
    "last_name": "Attac",
    "email": "pattac1o@slate.com",
    "gender": "Male",
    "phone": "130 457 4557"
  }, {
    "id": 62,
    "first_name": "Sky",
    "last_name": "Dilliway",
    "email": "sdilliway1p@amazon.co.jp",
    "gender": "Male",
    "phone": "669 395 5021"
  }, {
    "id": 63,
    "first_name": "Jemimah",
    "last_name": "Ruckert",
    "email": "jruckert1q@technorati.com",
    "gender": "Polygender",
    "phone": "619 896 8882"
  }, {
    "id": 64,
    "first_name": "Ronny",
    "last_name": "Rushworth",
    "email": "rrushworth1r@google.co.uk",
    "gender": "Male",
    "phone": "801 357 5542"
  }, {
    "id": 65,
    "first_name": "Stanislaw",
    "last_name": "Bugge",
    "email": "sbugge1s@google.com.hk",
    "gender": "Male",
    "phone": "933 186 6493"
  }, {
    "id": 66,
    "first_name": "George",
    "last_name": "Itzkovici",
    "email": "gitzkovici1t@imageshack.us",
    "gender": "Genderqueer",
    "phone": "115 693 8067"
  }, {
    "id": 67,
    "first_name": "Diana",
    "last_name": "Bailey",
    "email": "dbailey1u@amazon.co.uk",
    "gender": "Non-binary",
    "phone": "349 857 7117"
  }, {
    "id": 68,
    "first_name": "Modestia",
    "last_name": "Kleinholz",
    "email": "mkleinholz1v@upenn.edu",
    "gender": "Female",
    "phone": "833 551 6213"
  }, {
    "id": 69,
    "first_name": "Marysa",
    "last_name": "Jollands",
    "email": "mjollands1w@ebay.co.uk",
    "gender": "Female",
    "phone": "789 942 4370"
  }, {
    "id": 70,
    "first_name": "Arel",
    "last_name": "Groucock",
    "email": "agroucock1x@eventbrite.com",
    "gender": "Agender",
    "phone": "643 899 6420"
  }, {
    "id": 71,
    "first_name": "Ame",
    "last_name": "Dale",
    "email": "adale1y@umn.edu",
    "gender": "Female",
    "phone": "192 573 4387"
  }, {
    "id": 72,
    "first_name": "Hyacinth",
    "last_name": "Florez",
    "email": "hflorez1z@moonfruit.com",
    "gender": "Female",
    "phone": "286 540 0957"
  }, {
    "id": 73,
    "first_name": "Janela",
    "last_name": "Fulker",
    "email": "jfulker20@about.me",
    "gender": "Female",
    "phone": "984 628 9469"
  }, {
    "id": 74,
    "first_name": "Pablo",
    "last_name": "Cholmondeley",
    "email": "pcholmondeley21@alexa.com",
    "gender": "Genderqueer",
    "phone": "363 711 9194"
  }, {
    "id": 75,
    "first_name": "Emerson",
    "last_name": "Kemwall",
    "email": "ekemwall22@google.com.br",
    "gender": "Male",
    "phone": "979 844 2726"
  }, {
    "id": 76,
    "first_name": "Nessy",
    "last_name": "Crichten",
    "email": "ncrichten23@stanford.edu",
    "gender": "Female",
    "phone": "975 107 2422"
  }, {
    "id": 77,
    "first_name": "Lincoln",
    "last_name": "Sleight",
    "email": "lsleight24@uol.com.br",
    "gender": "Male",
    "phone": "609 974 9692"
  }, {
    "id": 78,
    "first_name": "Shalom",
    "last_name": "Scrafton",
    "email": "sscrafton25@delicious.com",
    "gender": "Male",
    "phone": "999 676 8772"
  }, {
    "id": 79,
    "first_name": "Dame",
    "last_name": "Kunisch",
    "email": "dkunisch26@gravatar.com",
    "gender": "Male",
    "phone": "534 325 5015"
  }, {
    "id": 80,
    "first_name": "Paddie",
    "last_name": "Baggallay",
    "email": "pbaggallay27@opensource.org",
    "gender": "Male",
    "phone": "847 114 1121"
  }, {
    "id": 81,
    "first_name": "Brad",
    "last_name": "Peatheyjohns",
    "email": "bpeatheyjohns28@ted.com",
    "gender": "Male",
    "phone": "834 384 8141"
  }, {
    "id": 82,
    "first_name": "Esmaria",
    "last_name": "Aleksidze",
    "email": "ealeksidze29@soup.io",
    "gender": "Female",
    "phone": "833 199 3202"
  }, {
    "id": 83,
    "first_name": "Conway",
    "last_name": "Lechmere",
    "email": "clechmere2a@umn.edu",
    "gender": "Male",
    "phone": "797 676 3018"
  }, {
    "id": 84,
    "first_name": "Whitney",
    "last_name": "Eshelby",
    "email": "weshelby2b@ihg.com",
    "gender": "Female",
    "phone": "367 342 6800"
  }, {
    "id": 85,
    "first_name": "Johannes",
    "last_name": "Putson",
    "email": "jputson2c@si.edu",
    "gender": "Male",
    "phone": "608 427 1739"
  }, {
    "id": 86,
    "first_name": "Cherida",
    "last_name": "Waliszek",
    "email": "cwaliszek2d@alibaba.com",
    "gender": "Female",
    "phone": "886 698 6025"
  }, {
    "id": 87,
    "first_name": "Wash",
    "last_name": "Devitt",
    "email": "wdevitt2e@ustream.tv",
    "gender": "Male",
    "phone": "902 858 9131"
  }, {
    "id": 88,
    "first_name": "Vladimir",
    "last_name": "Hazlewood",
    "email": "vhazlewood2f@constantcontact.com",
    "gender": "Male",
    "phone": "917 951 3216"
  }, {
    "id": 89,
    "first_name": "Berri",
    "last_name": "Pringell",
    "email": "bpringell2g@disqus.com",
    "gender": "Female",
    "phone": "787 213 4035"
  }, {
    "id": 90,
    "first_name": "Alisander",
    "last_name": "Middlemass",
    "email": "amiddlemass2h@scribd.com",
    "gender": "Male",
    "phone": "901 766 3966"
  }, {
    "id": 91,
    "first_name": "Catha",
    "last_name": "Fabry",
    "email": "cfabry2i@vimeo.com",
    "gender": "Female",
    "phone": "717 193 9933"
  }, {
    "id": 92,
    "first_name": "Myranda",
    "last_name": "Liddiard",
    "email": "mliddiard2j@fotki.com",
    "gender": "Female",
    "phone": "618 715 0282"
  }, {
    "id": 93,
    "first_name": "Claudie",
    "last_name": "Godber",
    "email": "cgodber2k@upenn.edu",
    "gender": "Female",
    "phone": "778 504 8825"
  }, {
    "id": 94,
    "first_name": "Catlaina",
    "last_name": "Thomesson",
    "email": "cthomesson2l@walmart.com",
    "gender": "Non-binary",
    "phone": "560 554 0258"
  }, {
    "id": 95,
    "first_name": "Alden",
    "last_name": "Drews",
    "email": "adrews2m@mozilla.com",
    "gender": "Male",
    "phone": "396 278 8783"
  }, {
    "id": 96,
    "first_name": "Nolana",
    "last_name": "Chinnock",
    "email": "nchinnock2n@indiegogo.com",
    "gender": "Female",
    "phone": "719 908 0095"
  }, {
    "id": 97,
    "first_name": "Melloney",
    "last_name": "Grigor",
    "email": "mgrigor2o@yale.edu",
    "gender": "Female",
    "phone": "542 999 8314"
  }, {
    "id": 98,
    "first_name": "Lionel",
    "last_name": "Venton",
    "email": "lventon2p@mapquest.com",
    "gender": "Male",
    "phone": "946 121 8492"
  }, {
    "id": 99,
    "first_name": "Priscilla",
    "last_name": "Jowitt",
    "email": "pjowitt2q@vk.com",
    "gender": "Female",
    "phone": "400 515 8767"
  }, {
    "id": 100,
    "first_name": "Kesley",
    "last_name": "Dutt",
    "email": "kdutt2r@apple.com",
    "gender": "Female",
    "phone": "395 555 5551"
  }]
function Filter() {
    const [search, setSearch] = useState ('')
    return (
   
        <section id="filter">
            <h1>Contact Keeper</h1>
            <Form>
                <InputGroup className='my-3'>
                    <Form.Control 
                    onChange={(e)=> setSearch(e.target.value)}
                    pleaceholder='Search contacts'/>
                </InputGroup>
            </Form>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {data.filter((item)=>{
                        return search.toLowerCase() === '' ? item : item.first_name.toLowerCase().includes(search);
                    }).map((item) =>(
                        <tr key={item.id}>
                            <td>{item.first_name}</td>
                            <td>{item.last_name}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                        </tr>

                    
                    ))}
                </tbody>
            </Table>
           
     </section>
    );
}
export default Filter;
