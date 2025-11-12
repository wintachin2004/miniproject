import { Box, Container, Heading, Text, Card, Flex, Avatar, Badge, Separator } from '@radix-ui/themes';

function Profile() {
    return (
        <Container size="3" py="6">
            <Card>
                <Flex direction="column" gap="4">
                    {/* Header Section */ }
                    <Flex align="center" gap="4">
                        <Avatar
                          size="8"
                          src="/ME.jpg" 
                          radius="full"
                          fallback="SP"
                          color="blue"
                        />
                        <Box>
                            <Heading size="7">เตชินท์ ดีสุวรรน์</Heading>
                            <Text size="3" color="gray">นักศึกษาวิศวกรรมคอมพิวเตอร์</Text>
                        </Box>
                    </Flex>
                    <Separator size="4"/>
                    {/* About Me Section */}
                    <Box>
                        <Heading size="5" mb="3">

                           เกี่ยวกับฉัน

                        </Heading>
                        <Text>
                            สวัสดีครับผม เตชินท์ ดีสุวรรน์ เป็นนักศึกษาที่มีความสนใจด้าน
                            การพัฒนาเว็บไซต์และเทคโนโลยีสมันใหม่ ชอบเรียนรู้สิ่งใหม่ๆ
                            และพัมนาทักษะการเขียนโปรแกรมอยู่เสมอ
                        </Text>


                    </Box>

                    <Separator size="4"/>
                    <Box>
                        <Heading size="5" mb="3">
                            ทักษะและความสามารถ
                        </Heading>
                        <Flex gap="2" wrap="wrap">
                            <Badge size="2" color="blue">HTML/CSS</Badge>
                            <Badge size="2" color="green">JavaScript</Badge>
                            <Badge size="2" color="purple">TypeScript</Badge> 
                            <Badge size="2" color="orange">React</Badge>
                            <Badge size="2" color="red">Node.js</Badge>
                            <Badge size="2" color="cyan">Git</Badge>
                            <Badge size="2" color="pink">Tailwind CSS</Badge>
                            <Badge size="2" color="indigo">Radix UI</Badge>


                        </Flex>
                        
                    </Box>
                    <Separator size="4"/>
                    <Box>
                        <Heading size="5" mb="3">
                            ข้อมูลติดต่อ
                        </Heading>
                        <Flex gap="3" wrap="wrap">
                            <a
                                href="https://www.instagram.com/iim_wiin/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white rounded-md shadow hover:opacity-90"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                                    <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm0 2h10c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3zm5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-3a1 1 0 100 2 1 1 0 000-2z" />
                                </svg>
                                Instagram
                            </a>

                            <a
                                href="https://web.facebook.com/tachin.deesuwan?locale=th_TH"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:opacity-90"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                                    <path d="M22 12a10 10 0 10-11.5 9.9v-7H8.5v-2.9h2V9.1c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2v1.5h2.2l-.4 2.9h-1.8v7A10 10 0 0022 12z" />
                                </svg>
                                Facebook
                            </a>

                            <a
                                href="tel:+09991234567899"
                                aria-label="โทรศัพท์"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md shadow hover:opacity-90"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                                    <path d="M6.6 10.8a15.05 15.05 0 006.6 6.6l2.2-2.2a1 1 0 01.9-.27c1 .3 2 .5 3 .5a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.3a1 1 0 011 1c0 1 .2 2 .5 3a1 1 0 01-.3.9L6.6 10.8z" />
                                </svg>
                                โทรศัพท์
                            </a>
                        </Flex>
                        <Text size="2" color="gray" mt="2">
                            
                        </Text>
                    </Box>
                </Flex>
            </Card>
        </Container>
    );
}
export default Profile;