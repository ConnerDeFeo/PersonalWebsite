import { Github, Linkedin, Mail } from 'lucide-react';
import SubstackIcon from './components/SubstackIcon';

export const EMAIL = 'jjd2843@g.rit.edu';
export const SUBSTACK_URL = 'https://connerjackdefeo.substack.com';
export const RESUME_URL =
  'https://drive.google.com/file/d/1RFEyk_cdvw1Q3YhDzoLTVkgxhdGzstrg/view?usp=sharing';

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/ConnerDeFeo', Icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/conner-jack-defeo/', Icon: Linkedin },
  { label: 'Substack', href: SUBSTACK_URL, Icon: SubstackIcon },
  { label: 'Email', href: `mailto:${EMAIL}`, Icon: Mail },
];
