import { company } from '@/lib/site-data'

export function PrivacyContent() {
  return (
    <>
      <p>
        A <strong>{company.name}</strong>, inscrita no CNPJ sob o nº{' '}
        {company.cnpj}, valoriza a privacidade dos seus usuários e está
        comprometida com a proteção dos dados pessoais, em conformidade com a
        Lei nº 13.709/2018 (Lei Geral de Proteção de Dados — LGPD).
      </p>

      <h3>1. Dados que coletamos</h3>
      <p>
        Coletamos os dados pessoais que você nos fornece voluntariamente, como:
      </p>
      <ul>
        <li>Nome completo;</li>
        <li>Endereço de e-mail;</li>
        <li>Número de telefone;</li>
        <li>Mensagens e informações enviadas por meio do formulário de contato.</li>
      </ul>
      <p>
        Também podemos coletar automaticamente dados de navegação, como endereço
        IP, tipo de dispositivo e páginas acessadas, por meio de cookies.
      </p>

      <h3>2. Como utilizamos seus dados</h3>
      <p>Os dados coletados são utilizados para as seguintes finalidades:</p>
      <ul>
        <li>Responder a solicitações e mensagens enviadas;</li>
        <li>Prestar e aprimorar nossos serviços;</li>
        <li>Enviar comunicações relacionadas aos serviços contratados;</li>
        <li>Cumprir obrigações legais e regulatórias.</li>
      </ul>

      <h3>3. Compartilhamento de dados</h3>
      <p>
        Não vendemos nem comercializamos seus dados pessoais. O compartilhamento
        ocorre apenas quando necessário para a prestação dos serviços, com
        parceiros e fornecedores, ou para cumprimento de obrigação legal.
      </p>

      <h3>4. Armazenamento e segurança</h3>
      <p>
        Adotamos medidas técnicas e organizacionais adequadas para proteger seus
        dados contra acessos não autorizados, perda, alteração ou divulgação
        indevida. Os dados são armazenados somente pelo período necessário ao
        cumprimento das finalidades descritas.
      </p>

      <h3>5. Seus direitos</h3>
      <p>Como titular dos dados, você tem direito a:</p>
      <ul>
        <li>Confirmar a existência de tratamento de dados;</li>
        <li>Acessar, corrigir ou atualizar seus dados;</li>
        <li>Solicitar a anonimização ou exclusão dos dados;</li>
        <li>Revogar o consentimento a qualquer momento.</li>
      </ul>

      <h3>6. Contato do encarregado de dados</h3>
      <p>
        Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento de
        dados, entre em contato pelo e-mail{' '}
        <strong>{company.email}</strong>.
      </p>
    </>
  )
}

export function TermsContent() {
  return (
    <>
      <p>
        Estes Termos de Uso regulam o acesso e a utilização do site da{' '}
        <strong>{company.name}</strong>, inscrita no CNPJ sob o nº{' '}
        {company.cnpj}. Ao acessar este site, você concorda integralmente com as
        condições abaixo.
      </p>

      <h3>1. Identificação da empresa</h3>
      <p>
        {company.name} — CNPJ {company.cnpj}. Telefone: {company.phone}.
        E-mail: {company.email}.
      </p>

      <h3>2. Objeto</h3>
      <p>
        Este site tem como finalidade apresentar os serviços digitais oferecidos
        pela empresa, bem como possibilitar o contato com potenciais clientes e
        parceiros.
      </p>

      <h3>3. Responsabilidades do usuário</h3>
      <ul>
        <li>Fornecer informações verdadeiras, exatas e atualizadas;</li>
        <li>Utilizar o site de forma ética e em conformidade com a legislação;</li>
        <li>Não praticar atos que possam comprometer a segurança ou o funcionamento do site;</li>
        <li>Respeitar os direitos de propriedade intelectual da empresa e de terceiros.</li>
      </ul>

      <h3>4. Propriedade intelectual</h3>
      <p>
        Todo o conteúdo deste site, incluindo textos, marcas, logotipos, imagens
        e layout, é de propriedade da empresa ou de seus licenciantes, sendo
        vedada a reprodução sem autorização prévia e expressa.
      </p>

      <h3>5. Limitação de responsabilidade</h3>
      <p>
        A empresa não se responsabiliza por danos decorrentes de
        indisponibilidades temporárias, falhas técnicas ou uso indevido do site
        por parte do usuário. As informações são fornecidas com o melhor esforço,
        sem garantia de resultados específicos.
      </p>

      <h3>6. Alterações</h3>
      <p>
        Estes Termos de Uso podem ser atualizados a qualquer momento, sendo
        recomendável a consulta periódica. O uso contínuo do site após
        alterações representa a aceitação das novas condições.
      </p>

      <h3>7. Foro</h3>
      <p>
        Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da
        comarca da sede da empresa para dirimir eventuais controvérsias.
      </p>
    </>
  )
}

export function CookiesContent() {
  return (
    <>
      <p>
        Esta Política de Cookies explica como a{' '}
        <strong>{company.name}</strong> (CNPJ {company.cnpj}) utiliza cookies e
        tecnologias semelhantes neste site.
      </p>

      <h3>1. O que são cookies</h3>
      <p>
        Cookies são pequenos arquivos de texto armazenados no seu dispositivo
        quando você visita um site, utilizados para garantir o funcionamento e
        melhorar a sua experiência de navegação.
      </p>

      <h3>2. Tipos de cookies utilizados</h3>
      <ul>
        <li>
          <strong>Essenciais:</strong> necessários ao funcionamento básico do
          site;
        </li>
        <li>
          <strong>Desempenho:</strong> ajudam a entender como os visitantes
          utilizam o site;
        </li>
        <li>
          <strong>Funcionais:</strong> permitem lembrar preferências e melhorar a
          usabilidade.
        </li>
      </ul>

      <h3>3. Gerenciamento de cookies</h3>
      <p>
        Você pode configurar o seu navegador para bloquear ou alertar sobre o uso
        de cookies. No entanto, algumas funcionalidades do site podem não
        funcionar corretamente caso os cookies sejam desativados.
      </p>

      <h3>4. Contato</h3>
      <p>
        Em caso de dúvidas sobre esta Política de Cookies, entre em contato pelo
        e-mail <strong>{company.email}</strong>.
      </p>
    </>
  )
}
